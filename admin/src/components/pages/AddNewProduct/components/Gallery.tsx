import { Icon } from '@iconify/react';
import { Box, FormHelperText, Typography, TextField } from '@mui/material';
import Button from 'components/ui/Button';
import { useSnackbar } from 'notistack';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { deleteFile, uploadFile, uploadImageFromUrl } from 'services/appApi';
import { InfoGroupWrapper } from '..';
import NewProductContext from '../Context';
import LinearProgress from '@mui/material/LinearProgress';
const fileExtensions: string[] = ['png', 'jpg', 'jpeg'];

const Gallery = () => {
  const { t } = useTranslation();
  const { setFieldValue, values, errors, setFieldError } = React.useContext(NewProductContext);
  const { enqueueSnackbar } = useSnackbar();
  const [progress, setProgress] = React.useState(0);
  const [imageUrl, setImageUrl] = React.useState('');
  const [isUploadingFromUrl, setIsUploadingFromUrl] = React.useState(false);

  const uploadProductImage = async (file: File) => {
    if (progress === 0) {
      const timer = setInterval(() => {
        setProgress((oldProgress: number) => {
          const diff = Math.random() * 20;
          return Math.min(oldProgress + diff, 100);
        });
      }, 200);
      checkFileType(file.type);
      const formData = new FormData();
      formData.append('image', file);
      formData.append('folder', 'product');
      const response: any = await uploadFile(formData);
      setProgress(0);
      clearInterval(timer);
      if (!response.success) {
        enqueueSnackbar(response.message, { variant: 'error' });
        return;
      }
      enqueueSnackbar(t('pages/products:uploadImageSuccess', { defaultValue: 'Image uploaded successfully' }), { variant: 'success' });
      const images = [...values.images, response.image];
      setFieldValue('images', images);
      setFieldError('images', '');
    }
  };

  function checkFileType(type: string) {
    const isImage = fileExtensions.some((ex: string) => type.includes(ex));
    if (!isImage) {
      enqueueSnackbar(t('pages/products:invalidImageType', { defaultValue: 'Only png, jpg, jpeg files are accepted' }), { variant: 'error' });
      return;
    }
  }
  const deleteProductImage = async (public_id: string) => {
    try {
      const response: any = await deleteFile(public_id);
      // Always remove from UI, even if backend says image not found (it's already gone)
      const images = values.images.filter((item: any) => item.public_id !== public_id);
      setFieldValue('images', images);
      
      if (response.success) {
        enqueueSnackbar(
          response.message || t('pages/products:deleteImageSuccess', { defaultValue: 'Image deleted successfully' }),
          { variant: 'success' }
        );
      } else {
        // Image might not exist, but we still removed it from UI
        enqueueSnackbar(
          t('pages/products:deleteImageSuccess', { defaultValue: 'Image deleted successfully' }),
          { variant: 'info' }
        );
      }
    } catch (error: any) {
      // Even if delete fails, remove from UI to prevent stuck state
      const images = values.images.filter((item: any) => item.public_id !== public_id);
      setFieldValue('images', images);
      
      // Only show error if it's not a "not found" case
      if (error?.message && !error.message.includes('not found')) {
        enqueueSnackbar(error.message || t('pages/products:deleteImageFailed', { defaultValue: 'Failed to delete image' }), { variant: 'error' });
      } else {
        enqueueSnackbar(t('pages/products:deleteImageSuccess', { defaultValue: 'Image deleted successfully' }), { variant: 'info' });
      }
    }
  };

  const handleUploadFromUrl = async () => {
    if (!imageUrl.trim()) {
      enqueueSnackbar(t('pages/products:imageUrlRequired', { defaultValue: 'Please enter an image URL' }), { variant: 'warning' });
      return;
    }

    // Validate URL format
    try {
      new URL(imageUrl.trim());
    } catch (error) {
      enqueueSnackbar(t('pages/products:invalidImageUrl', { defaultValue: 'Invalid image URL format' }), { variant: 'error' });
      return;
    }

    if (values.images.length >= 4) {
      enqueueSnackbar(t('pages/products:maxImages', { defaultValue: 'Maximum 4 images' }), { variant: 'warning' });
      return;
    }

    setIsUploadingFromUrl(true);
    setProgress(50);

    try {
      const response: any = await uploadImageFromUrl(imageUrl.trim(), 'product');
      setProgress(100);
      
      if (!response.success) {
        enqueueSnackbar(response.message || t('pages/products:uploadImageFailed', { defaultValue: 'Failed to upload image' }), { variant: 'error' });
        return;
      }

      enqueueSnackbar(t('pages/products:uploadImageSuccess', { defaultValue: 'Image uploaded successfully' }), { variant: 'success' });
      const images = [...values.images, response.image];
      setFieldValue('images', images);
      setFieldError('images', '');
      setImageUrl(''); // Clear input after successful upload
    } catch (error: any) {
      console.error('Upload from URL error:', error);
      enqueueSnackbar(
        error?.message || t('pages/products:uploadImageFailed', { defaultValue: 'Failed to upload image' }),
        { variant: 'error' }
      );
    } finally {
      setIsUploadingFromUrl(false);
      setProgress(0);
    }
  };

  const handleChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const { files } = e.target;
    console.log("💲💲💲 ~ handleChange ~ files:", files)
    const selectedFiles = files as FileList;
    console.log("💲💲💲 ~ handleChange ~ selectedFiles:", selectedFiles)
    await uploadProductImage(selectedFiles[0] as File);
    e.target.value = '';
  };

  return (
    <InfoGroupWrapper heading={t('pages/products:productImage', { defaultValue: 'Product image' })}>
      <section className='flex flex-col mb-10 w-full '>
        {/* Upload from URL Section */}
        {values.images.length < 4 && (
          <Box className='mb-4 p-4 border border-gray-300 rounded-lg bg-gray-50'>
            <Typography variant='body2' className='mb-2 font-medium'>
              {t('pages/products:uploadFromUrl', { defaultValue: 'Upload from URL' })}
            </Typography>
            <Box className='flex gap-2'>
              <TextField
                fullWidth
                size='small'
                placeholder={t('pages/products:enterImageUrl', { defaultValue: 'Enter image URL (e.g., https://example.com/image.jpg)' })}
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                disabled={isUploadingFromUrl}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleUploadFromUrl();
                  }
                }}
              />
              <Button
                variant='contained'
                onClick={handleUploadFromUrl}
                disabled={isUploadingFromUrl || !imageUrl.trim()}
              >
                {isUploadingFromUrl ? t('pages/products:uploading', { defaultValue: 'Uploading...' }) : t('pages/products:upload', { defaultValue: 'Upload' })}
              </Button>
            </Box>
          </Box>
        )}

        {/* File Upload Section */}
        <div className='file__bx text-center border-2 border-dashed'>
          <div className='upload-file' title={t('pages/products:uploadFile', { defaultValue: 'Upload file' })}>
            {values.images.length < 4 ? (
              <label
                htmlFor='upload-file'
                className='flex flex-col cursor-pointer items-center justify-center gap-6 h-full w-full'
                onSubmit={() => {}}
              >
                <Icon icon='ri:upload-cloud-2-fill' className='text-[50px]' />
                <Typography className='text-lg font-medium text-[#495057]'>{t('pages/products:selectImage', { defaultValue: 'Select image' })}</Typography>
                <input
                  type='file'
                  id='upload-file'
                  name='image'
                  hidden
                  multiple={false}
                  onChange={handleChange}
                />
              </label>
            ) : (
              <Typography className='text-lg font-medium text-[#495057]'>{t('pages/products:maxImages', { defaultValue: 'Maximum 4 images' })}</Typography>
            )}
          </div>
        </div>
        {errors.images && (
          <FormHelperText error={Boolean(errors.images)} className='text-xs mt-2 ml-1'>
            {errors.image}
          </FormHelperText>
        )}
        {progress !== 0 && (
          <LinearProgress variant='determinate' className='my-2' value={progress} />
        )}
        {values.images.length > 0 &&
          values.images.map((item: any, index: number) => (
            <Box
              key={index}
              className='flex justify-between items-center p-2 border border-[#e9ebec] mt-2 rounded-md'
            >
              <img src={item.url} alt={item.url} className='w-12 h-12 object-cover' />
              <Button
                variant='contained'
                className='btn--danger h-8 font-normal text-[13px]'
                onClick={() => deleteProductImage(item.public_id)}
              >
                {t('shared/common:delete', { defaultValue: 'Delete' })}
              </Button>
            </Box>
          ))}
      </section>
    </InfoGroupWrapper>
  );
};

export default React.memo(Gallery);
