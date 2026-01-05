import { Box, Typography } from '@mui/material';
import Button from 'components/ui/Button';
import Calendar from 'components/ui/Calendar';
import TextField from 'components/ui/TextField';
import { useFormik } from 'formik';
import { useSnackbar } from 'notistack';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { createOrUpdateSample, getSampleByName } from 'services/sampleApi';
import { ResponseType } from 'types';
import { fetchAllProduct } from 'services/productApi';
import { ProductDataType } from 'types/product';
import dayjs, { Dayjs } from 'dayjs';
import DropDown from 'components/ui/Dropdown';

interface FlashSaleProduct {
  productId: string;
  name: string;
  href: string;
}

interface FlashSaleFormData {
  title: string;
  products: FlashSaleProduct[];
  endTime: Dayjs | null;
}

const FlashSaleTemplate = () => {
  const { t } = useTranslation();
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState<ProductDataType[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<FlashSaleProduct[]>([]);

  const formik = useFormik<FlashSaleFormData>({
    initialValues: {
      title: 'SẢN PHẨM KHUYẾN MÃI',
      products: [] as FlashSaleProduct[],
      endTime: null as Dayjs | null,
    },
    onSubmit: async (values: FlashSaleFormData) => {
      if (!values.endTime) {
        enqueueSnackbar(t('pages/flashSale:selectEndTime', { defaultValue: 'Please select end time' }), { variant: 'warning' });
        return;
      }

      if (values.products.length === 0) {
        enqueueSnackbar(t('pages/flashSale:selectAtLeastOneProduct', { defaultValue: 'Please select at least one product' }), { variant: 'warning' });
        return;
      }

      setLoading(true);
      try {
        const data = {
          title: values.title,
          products: values.products,
          endTime: values.endTime.toISOString(),
        };

        await createOrUpdateSample('flash-sale-products', data);
        enqueueSnackbar(t('pages/flashSale:saveSuccess', { defaultValue: 'Flash sale saved successfully' }), { variant: 'success' });
      } catch (error: any) {
        enqueueSnackbar(error?.message || t('pages/flashSale:saveError', { defaultValue: 'Failed to save flash sale' }), { variant: 'error' });
      } finally {
        setLoading(false);
      }
    },
  });

  const { values, handleChange, handleSubmit, handleBlur, errors, touched, setFieldValue } = formik;

  useEffect(() => {
    loadFlashSaleData();
    loadProducts();
  }, []);

  const loadFlashSaleData = async () => {
    try {
      const sample = await getSampleByName('flash-sale-products');
      if (sample && sample.data) {
        formik.setValues({
          title: sample.data.title || '',
          products: sample.data.products || [],
          endTime: sample.data.endTime ? dayjs(sample.data.endTime) : null,
        });
        setSelectedProducts(sample.data.products || []);
      }
    } catch (error) {
      console.error('Load flash sale data error:', error);
    }
  };

  const loadProducts = async () => {
    try {
      const res: ResponseType = await fetchAllProduct(1, 100);
      if (res.success && res.products) {
        setProducts(res.products);
      }
    } catch (error) {
      console.error('Load products error:', error);
    }
  };

  const handleChangeDate = (newValue: Dayjs | null) => {
    setFieldValue('endTime', newValue);
  };

  const handleAddProduct = (productId: string) => {
    const product = products.find((p) => p._id === productId);
    if (!product) return;

    const newProduct = {
      productId: product._id,
      name: product.name,
      href: `/products/${product._id}`,
    };

    if (!selectedProducts.find((p) => p.productId === productId)) {
      const updated = [...selectedProducts, newProduct];
      setSelectedProducts(updated);
      setFieldValue('products', updated);
    }
  };

  const handleRemoveProduct = (productId: string) => {
    const updated = selectedProducts.filter((p) => p.productId !== productId);
    setSelectedProducts(updated);
    setFieldValue('products', updated);
  };

  const productOptions = products.map((product) => ({
    _id: product._id,
    name: product.name,
  }));

  return (
    <Box className="p-6">
      <Typography variant="h5" className="mb-6">
        {t('pages/flashSale:title', { defaultValue: 'Flash Sale Management' })}
      </Typography>

      <form onSubmit={handleSubmit}>
        <Box className="space-y-4">
          <TextField
            type="text"
            label={t('pages/flashSale:flashSaleTitle', { defaultValue: 'Title' })}
            name="title"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.title && Boolean(errors.title)}
            helperText={touched.title && errors.title}
            placeholder={t('pages/flashSale:enterTitle', { defaultValue: 'Enter title' })}
            fullWidth
          />

          <Calendar
            label={t('pages/flashSale:endTime', { defaultValue: 'End Time' })}
            value={values.endTime}
            onChange={handleChangeDate}
            minDate={dayjs()}
            renderInput={(params: any) => (
              <TextField
                {...params}
                name="endTime"
                onBlur={handleBlur}
                error={touched.endTime && Boolean(errors.endTime)}
                helperText={touched.endTime && errors.endTime}
              />
            )}
          />

          <Box>
            <Typography variant="subtitle1" className="mb-2">
              {t('pages/flashSale:selectProduct', { defaultValue: 'Select Product' })}
            </Typography>
            <DropDown
              options={productOptions}
              value=""
              onChange={(e) => {
                const value = e.target.value as string;
                if (value) {
                  handleAddProduct(value);
                }
              }}
              placeholder={t('pages/flashSale:selectProduct', { defaultValue: 'Select Product' })}
            />
          </Box>

          <Box>
            <Typography variant="subtitle1" className="mb-2">
              {t('pages/flashSale:selectedProducts', { defaultValue: 'Selected Products' })} ({selectedProducts.length})
            </Typography>
            <Box className="space-y-2">
              {selectedProducts.map((product) => (
                <Box
                  key={product.productId}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded"
                >
                  <Typography>{product.name}</Typography>
                  <Button
                    type="button"
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => handleRemoveProduct(product.productId)}
                  >
                    {t('pages/flashSale:remove', { defaultValue: 'Remove' })}
                  </Button>
                </Box>
              ))}
            </Box>
          </Box>

          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? t('pages/flashSale:saving', { defaultValue: 'Saving...' }) : t('pages/flashSale:save', { defaultValue: 'Save' })}
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default FlashSaleTemplate;

