import { Box, Card, Typography, Button, TextField, Paper, Chip, LinearProgress } from '@mui/material';
import { useState, useRef } from 'react';
import { useSnackbar } from 'notistack';
import { useNavigate } from 'react-router-dom';
import { Icon } from '@iconify/react';
import { bulkImportProducts } from 'services/productApi';
import { bulkUploadImagesFromUrls } from 'services/appApi';
import { APP_ROUTES } from 'utils/app-config';
import { ProductFormDataType } from 'types/product';

interface ImportResult {
  success: number;
  failed: number;
  skipped: number;
  details: {
    success: Array<{ index: number; code: string; name: string; productId: string }>;
    failed: Array<{ index: number; code: string; name: string; error: string }>;
    skipped: Array<{ index: number; code: string; name: string; reason: string }>;
  };
}

const BulkImportProductTemplate = () => {
  const { enqueueSnackbar } = useSnackbar();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [products, setProducts] = useState<ProductFormDataType[]>([]);
  const [jsonInput, setJsonInput] = useState('');
  const [isImporting, setIsImporting] = useState(false);
  const [importResult, setImportResult] = useState<ImportResult | null>(null);
  const [activeTab, setActiveTab] = useState<'file' | 'json'>('file');
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploadingImages, setIsUploadingImages] = useState(false);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    
    if (file.name.endsWith('.json')) {
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const parsed = JSON.parse(content);
          
          if (Array.isArray(parsed)) {
            setProducts(parsed);
            setJsonInput(JSON.stringify(parsed, null, 2));
            enqueueSnackbar(`Đã tải ${parsed.length} sản phẩm từ file JSON`, { variant: 'success' });
          } else {
            enqueueSnackbar('File JSON phải chứa một mảng sản phẩm', { variant: 'error' });
          }
        } catch (error) {
          enqueueSnackbar('Lỗi đọc file JSON. Vui lòng kiểm tra định dạng file.', { variant: 'error' });
        }
      };
      reader.readAsText(file);
    } else if (file.name.endsWith('.csv')) {
      reader.onload = (e) => {
        try {
          const content = e.target?.result as string;
          const csvProducts = parseCSV(content);
          setProducts(csvProducts);
          setJsonInput(JSON.stringify(csvProducts, null, 2));
          enqueueSnackbar(`Đã tải ${csvProducts.length} sản phẩm từ file CSV`, { variant: 'success' });
        } catch (error) {
          enqueueSnackbar('Lỗi đọc file CSV. Vui lòng kiểm tra định dạng file.', { variant: 'error' });
        }
      };
      reader.readAsText(file);
    } else {
      enqueueSnackbar('Chỉ hỗ trợ file CSV hoặc JSON', { variant: 'error' });
    }
  };

  const parseCSV = (csvContent: string): ProductFormDataType[] => {
    const lines = csvContent.split('\n').filter(line => line.trim());
    if (lines.length < 2) return [];

    const firstLine = lines[0];
    if (!firstLine || firstLine.trim() === '') return [];
    
    const headers = firstLine.split(',').map((h: string) => h.trim().toLowerCase());
    const products: ProductFormDataType[] = [];

    for (let i = 1; i < lines.length; i++) {
      const line = lines[i];
      if (!line) continue;
      
      const values = line.split(',').map(v => v.trim());
      if (values.length !== headers.length) continue;

      const product: any = {
        name: '',
        code: '',
        price: 0,
        available: 0,
        description: '',
        brand: '',
        category: '',
        subcategory: '',
        tags: [],
        images: [],
      };

      headers.forEach((header, index) => {
        const value = values[index] || '';
        if (header === 'name') product.name = value;
        else if (header === 'code') product.code = value;
        else if (header === 'price') product.price = parseFloat(value) || 0;
        else if (header === 'available') product.available = parseInt(value) || 0;
        else if (header === 'description') product.description = value;
        else if (header === 'brand') product.brand = value;
        else if (header === 'category') product.category = value;
        else if (header === 'subcategory') product.subcategory = value;
        else if (header === 'tags') product.tags = value ? value.split(';').map((t: string) => t.trim()) : [];
        else if (header === 'width') product.width = value ? parseFloat(value) : undefined;
        else if (header === 'length') product.length = value ? parseFloat(value) : undefined;
        else if (header === 'height') product.height = value ? parseFloat(value) : undefined;
        else if (header === 'weight') product.weight = value ? parseFloat(value) : undefined;
      });

      if (product.name && product.code) {
        products.push(product);
      }
    }

    return products;
  };

  const handleJsonInput = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (Array.isArray(parsed)) {
        setProducts(parsed);
        enqueueSnackbar(`Đã tải ${parsed.length} sản phẩm từ JSON`, { variant: 'success' });
      } else {
        enqueueSnackbar('JSON phải là một mảng sản phẩm', { variant: 'error' });
      }
    } catch (error) {
      enqueueSnackbar('Lỗi định dạng JSON. Vui lòng kiểm tra lại.', { variant: 'error' });
    }
  };

  // Process image URLs and convert to Cloudinary format
  const processImageUrls = async (productsToProcess: ProductFormDataType[]): Promise<ProductFormDataType[]> => {
    // Collect all unique image URLs
    const imageUrlMap = new Map<string, { url: string; public_id: string }>();
    const imageUrls: string[] = [];

    productsToProcess.forEach((product) => {
      // Handle images as array of URLs or array of objects
      if (product.images && Array.isArray(product.images)) {
        product.images.forEach((img: any) => {
          let imageUrl = '';
          if (typeof img === 'string') {
            imageUrl = img;
          } else if (img && img.url && typeof img.url === 'string') {
            imageUrl = img.url;
          }

          // Only process if it's a valid URL (not already a Cloudinary URL)
          if (imageUrl && imageUrl.startsWith('http') && !imageUrl.includes('cloudinary.com') && !imageUrlMap.has(imageUrl)) {
            imageUrls.push(imageUrl);
            imageUrlMap.set(imageUrl, { url: '', public_id: '' }); // Placeholder
          }
        });
      }
    });

    if (imageUrls.length === 0) {
      return productsToProcess; // No URLs to process
    }

    setIsUploadingImages(true);
    setUploadProgress(10);

    try {
      // Upload images in batches (max 50 per request)
      const batchSize = 50;
      const batches: string[][] = [];
      for (let i = 0; i < imageUrls.length; i += batchSize) {
        batches.push(imageUrls.slice(i, i + batchSize));
      }

      let processedCount = 0;
      for (const batch of batches) {
        setUploadProgress(10 + (processedCount / imageUrls.length) * 80);
        
        try {
          const uploadResponse = await bulkUploadImagesFromUrls(batch, 'product');
          
          // Handle different possible response structures
          const responseData = uploadResponse?.data || uploadResponse;
          
          if (responseData?.success && responseData?.results?.details?.success) {
            // Map uploaded images
            const successCount = responseData.results.details.success.length;
            responseData.results.details.success.forEach((item: any) => {
              if (item?.image?.url && item?.image?.public_id) {
                imageUrlMap.set(item.url, {
                  url: item.image.url,
                  public_id: item.image.public_id,
                });
              } else {
                console.warn('Uploaded image missing url or public_id:', item);
              }
            });
            
            console.log(`Successfully uploaded ${successCount} images from batch`);
            
            // Log failed uploads for debugging
            if (responseData.results.details.failed?.length > 0) {
              console.warn('Some images failed to upload:', responseData.results.details.failed);
            }
          } else {
            console.warn('Upload response structure unexpected:', responseData);
            console.warn('Full response:', uploadResponse);
          }
        } catch (error: any) {
          console.error('Batch upload error:', error);
          console.error('Error details:', error?.response?.data || error?.message);
          // Continue with other batches even if one fails
        }
        
        processedCount += batch.length;
      }

      setUploadProgress(90);

      // Replace image URLs with Cloudinary images
      const processedProducts = productsToProcess.map((product, productIndex) => {
        if (!product.images || !Array.isArray(product.images)) {
          return product;
        }

        const processedImages = product.images
          .map((img: any) => {
            let imageUrl = '';
            if (typeof img === 'string') {
              imageUrl = img;
            } else if (img && img.url && typeof img.url === 'string') {
              imageUrl = img.url;
            }

            // If it's already a Cloudinary image object with both url and public_id, keep it
            if (img && typeof img === 'object' && img.url && img.public_id) {
              // Verify it's a valid Cloudinary image (has cloudinary.com in URL or valid public_id format)
              if (img.url.includes('cloudinary.com') || img.public_id.startsWith('product/')) {
                return img;
              }
            }

            // If we have the uploaded version (successfully uploaded), use it
            if (imageUrl && imageUrlMap.has(imageUrl)) {
              const cloudinaryImg = imageUrlMap.get(imageUrl);
              // Only use if it has a valid URL (was successfully uploaded)
              if (cloudinaryImg && cloudinaryImg.url && cloudinaryImg.public_id) {
                return cloudinaryImg;
              }
            }

            // If it's already a Cloudinary URL, convert to object format
            if (imageUrl && imageUrl.includes('cloudinary.com')) {
              // Try to extract public_id from URL
              const urlParts = imageUrl.split('/');
              const publicIdPart = urlParts[urlParts.length - 1]?.split('.')[0] || '';
              // Only create object if we can extract a valid public_id
              if (publicIdPart) {
                return {
                  url: imageUrl,
                  public_id: publicIdPart,
                };
              }
            }

            // If it's a string URL that wasn't uploaded successfully, keep it as-is
            // The server can accept external URLs, so we'll preserve them
            if (imageUrl && typeof img === 'string' && !imageUrl.includes('cloudinary.com')) {
              // Check if this URL was attempted but failed
              if (imageUrlMap.has(imageUrl)) {
                const attemptedImg = imageUrlMap.get(imageUrl);
                // If it has a valid URL (successfully uploaded), use it
                if (attemptedImg && attemptedImg.url && attemptedImg.public_id) {
                  return attemptedImg;
                }
                // If upload failed, keep the original URL as an image object
                // Generate a unique public_id based on URL hash to avoid duplicates
                const urlHash = imageUrl.split('').reduce((acc: number, char: string) => {
                  const hash = ((acc << 5) - acc) + char.charCodeAt(0);
                  return hash & hash;
                }, 0);
                return {
                  url: imageUrl,
                  public_id: `external_${Math.abs(urlHash)}_${Date.now()}`,
                };
              } else {
                // URL was never attempted (shouldn't happen, but keep it anyway)
                const urlHash = imageUrl.split('').reduce((acc: number, char: string) => {
                  const hash = ((acc << 5) - acc) + char.charCodeAt(0);
                  return hash & hash;
                }, 0);
                return {
                  url: imageUrl,
                  public_id: `external_${Math.abs(urlHash)}_${Date.now()}`,
                };
              }
            }

            // If it's already an object but missing public_id, try to handle it
            if (img && typeof img === 'object' && img.url) {
              if (img.url.includes('cloudinary.com')) {
                // Try to extract public_id from Cloudinary URL
                const urlParts = img.url.split('/');
                const publicIdPart = urlParts[urlParts.length - 1]?.split('.')[0] || '';
                if (publicIdPart) {
                  return {
                    url: img.url,
                    public_id: publicIdPart,
                  };
                }
              }
              // If not Cloudinary and no public_id, create one to preserve the image
              if (img.url) {
                const urlHash = img.url.split('').reduce((acc: number, char: string) => {
                  const hash = ((acc << 5) - acc) + char.charCodeAt(0);
                  return hash & hash;
                }, 0);
                return {
                  url: img.url,
                  public_id: img.public_id || `external_${Math.abs(urlHash)}_${Date.now()}`,
                };
              }
              return null;
            }

            // Fallback: return null to filter out invalid images
            return null;
          })
          .filter((img: any) => img !== null); // Remove any null/invalid images

        const result = {
          ...product,
          images: processedImages,
        };
        
        // Log if product has no images after processing
        if (processedImages.length === 0 && product.images && product.images.length > 0) {
          console.warn(`Product ${productIndex + 1} (${product.code}) lost all images during processing. Original images:`, product.images);
        }
        
        return result;
      });

      setUploadProgress(100);
      
      // Log summary of processed products
      const productsWithImages = processedProducts.filter(p => p.images && p.images.length > 0).length;
      console.log(`Processed ${processedProducts.length} products, ${productsWithImages} have images`);
      
      return processedProducts;
    } catch (error) {
      console.error('Image processing error:', error);
      enqueueSnackbar('Có lỗi xảy ra khi xử lý ảnh. Tiếp tục với ảnh gốc...', { variant: 'warning' });
      return productsToProcess; // Return original if processing fails
    } finally {
      setIsUploadingImages(false);
      setUploadProgress(0);
    }
  };

  const handleImport = async () => {
    if (products.length === 0) {
      enqueueSnackbar('Vui lòng thêm ít nhất một sản phẩm để import', { variant: 'warning' });
      return;
    }

    if (products.length > 100) {
      enqueueSnackbar('Tối đa 100 sản phẩm mỗi lần import', { variant: 'error' });
      return;
    }

    setIsImporting(true);
    setImportResult(null);

    try {
      // Process image URLs first
      enqueueSnackbar('Đang xử lý ảnh...', { variant: 'info' });
      const processedProducts = await processImageUrls(products);

      // Now import products
      enqueueSnackbar('Đang import sản phẩm...', { variant: 'info' });
      const response = await bulkImportProducts(processedProducts);
      
      if (response.data.success) {
        setImportResult(response.data.results);
        enqueueSnackbar(
          `Import thành công: ${response.data.results.success} sản phẩm, ${response.data.results.failed} thất bại, ${response.data.results.skipped} bỏ qua`,
          { variant: 'success' }
        );
      } else {
        enqueueSnackbar(response.data.message || 'Import thất bại', { variant: 'error' });
      }
    } catch (error: any) {
      console.error('Import error:', error);
      enqueueSnackbar(
        error.response?.data?.message || 'Có lỗi xảy ra khi import sản phẩm',
        { variant: 'error' }
      );
    } finally {
      setIsImporting(false);
    }
  };

  const downloadTemplate = () => {
    const template = [
      {
        name: 'iPhone 15 Pro Max',
        code: 'IP15PM001',
        price: 29990000,
        available: 50,
        description: 'iPhone 15 Pro Max 256GB',
        brand: 'apple',
        category: '',
        subcategory: '',
        tags: ['smartphone', 'apple'],
        images: [
          'https://example.com/images/iphone15-1.jpg',
          'https://example.com/images/iphone15-2.jpg'
        ],
        width: 76.2,
        length: 159.9,
        height: 8.25,
        weight: 221,
      },
    ];

    const blob = new Blob([JSON.stringify(template, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'product-import-template.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Box className="flex flex-wrap py-4 px-4">
      <Box className="w-full mb-4">
        <Typography variant="h4" className="mb-2">
          Import Sản Phẩm Hàng Loạt
        </Typography>
        <Typography variant="body2" className="text-gray-600">
          Import từ 1 đến 100 sản phẩm cùng lúc bằng file CSV hoặc JSON
        </Typography>
      </Box>

      {/* Tabs */}
      <Box className="w-full mb-4">
        <Box className="flex gap-2 border-b">
          <Button
            variant={activeTab === 'file' ? 'contained' : 'text'}
            onClick={() => setActiveTab('file')}
          >
            Upload File
          </Button>
          <Button
            variant={activeTab === 'json' ? 'contained' : 'text'}
            onClick={() => setActiveTab('json')}
          >
            JSON Input
          </Button>
        </Box>
      </Box>

      {/* File Upload Tab */}
      {activeTab === 'file' && (
        <Card className="w-full p-4 mb-4">
          <Box className="mb-4">
            <Button
              variant="outlined"
              startIcon={<Icon icon="mdi:cloud-upload" />}
              onClick={() => fileInputRef.current?.click()}
              className="mb-2"
            >
              Chọn File (CSV/JSON)
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.json"
              onChange={handleFileUpload}
              style={{ display: 'none' }}
            />
            <Button
              variant="text"
              onClick={downloadTemplate}
              className="ml-2"
            >
              Tải Template JSON
            </Button>
          </Box>
          <Typography variant="body2" className="text-gray-600">
            Hỗ trợ file CSV hoặc JSON. File CSV cần có header: name, code, price, available, description, brand, category, subcategory, tags, width, length, height, weight
          </Typography>
        </Card>
      )}

      {/* JSON Input Tab */}
      {activeTab === 'json' && (
        <Card className="w-full p-4 mb-4">
          <TextField
            fullWidth
            multiline
            rows={10}
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder='[{"name": "Product Name", "code": "CODE001", "price": 100000, "available": 10, ...}]'
            className="mb-2"
          />
          <Button variant="contained" onClick={handleJsonInput}>
            Parse JSON
          </Button>
        </Card>
      )}

      {/* Products Preview */}
      {products.length > 0 && (
        <Card className="w-full p-4 mb-4">
          <Typography variant="h6" className="mb-2">
            Xem Trước ({products.length} sản phẩm)
          </Typography>
          <Box className="max-h-96 overflow-y-auto">
            {products.slice(0, 10).map((product, index) => (
              <Paper key={index} className="p-2 mb-2">
                <Typography variant="body2">
                  <strong>{index + 1}.</strong> {product.name} - {product.code} - {product.price?.toLocaleString('vi-VN')}đ
                </Typography>
              </Paper>
            ))}
            {products.length > 10 && (
              <Typography variant="body2" className="text-gray-600 mt-2">
                ... và {products.length - 10} sản phẩm khác
              </Typography>
            )}
          </Box>
        </Card>
      )}

      {/* Upload Progress */}
      {(isUploadingImages || uploadProgress > 0) && (
        <Card className="w-full p-4 mb-4">
          <Typography variant="body2" className="mb-2">
            {isUploadingImages ? 'Đang upload ảnh lên Cloudinary...' : 'Đã hoàn thành upload ảnh'}
          </Typography>
          <LinearProgress variant="determinate" value={uploadProgress} />
          <Typography variant="caption" className="mt-1 text-gray-600">
            {Math.round(uploadProgress)}%
          </Typography>
        </Card>
      )}

      {/* Import Button */}
      <Box className="w-full mb-4 flex gap-2">
        <Button
          variant="contained"
          color="primary"
          onClick={handleImport}
          disabled={isImporting || isUploadingImages || products.length === 0}
        >
          {isImporting ? 'Đang Import...' : isUploadingImages ? 'Đang Upload Ảnh...' : `Import ${products.length} Sản Phẩm`}
        </Button>
        <Button
          variant="outlined"
          onClick={() => {
            setProducts([]);
            setJsonInput('');
            setImportResult(null);
          }}
        >
          Xóa Dữ Liệu
        </Button>
        <Button
          variant="text"
          onClick={() => navigate(APP_ROUTES.ALL_PRODUCT)}
        >
          Quay Lại
        </Button>
      </Box>

      {/* Import Results */}
      {importResult && (
        <Card className="w-full p-4">
          <Typography variant="h6" className="mb-4">
            Kết Quả Import
          </Typography>
          
          <Box className="flex gap-4 mb-4">
            <Chip
              icon={<Icon icon="mdi:check-circle" />}
              label={`Thành công: ${importResult.success}`}
              color="success"
            />
            <Chip
              icon={<Icon icon="mdi:alert-circle" />}
              label={`Thất bại: ${importResult.failed}`}
              color="error"
            />
            <Chip
              icon={<Icon icon="mdi:alert" />}
              label={`Bỏ qua: ${importResult.skipped}`}
              color="warning"
            />
          </Box>

          {importResult.details.failed.length > 0 && (
            <Box className="mb-4">
              <Typography variant="subtitle2" className="mb-2 text-red-600">
                Sản phẩm thất bại:
              </Typography>
              <Box className="max-h-48 overflow-y-auto">
                {importResult.details.failed.map((item, index) => (
                  <Paper key={index} className="p-2 mb-1 bg-red-50">
                    <Typography variant="body2">
                      <strong>#{item.index}</strong> {item.name} ({item.code}): {item.error}
                    </Typography>
                  </Paper>
                ))}
              </Box>
            </Box>
          )}

          {importResult.details.skipped.length > 0 && (
            <Box className="mb-4">
              <Typography variant="subtitle2" className="mb-2 text-orange-600">
                Sản phẩm bỏ qua:
              </Typography>
              <Box className="max-h-48 overflow-y-auto">
                {importResult.details.skipped.map((item, index) => (
                  <Paper key={index} className="p-2 mb-1 bg-orange-50">
                    <Typography variant="body2">
                      <strong>#{item.index}</strong> {item.name} ({item.code}): {item.reason}
                    </Typography>
                  </Paper>
                ))}
              </Box>
            </Box>
          )}

          {importResult.details.success.length > 0 && (
            <Box>
              <Typography variant="subtitle2" className="mb-2 text-green-600">
                Sản phẩm thành công:
              </Typography>
              <Box className="max-h-48 overflow-y-auto">
                {importResult.details.success.slice(0, 20).map((item, index) => (
                  <Paper key={index} className="p-2 mb-1 bg-green-50">
                    <Typography variant="body2">
                      <strong>#{item.index}</strong> {item.name} ({item.code})
                    </Typography>
                  </Paper>
                ))}
                {importResult.details.success.length > 20 && (
                  <Typography variant="body2" className="text-gray-600 mt-2">
                    ... và {importResult.details.success.length - 20} sản phẩm khác
                  </Typography>
                )}
              </Box>
            </Box>
          )}
        </Card>
      )}
    </Box>
  );
};

export default BulkImportProductTemplate;

