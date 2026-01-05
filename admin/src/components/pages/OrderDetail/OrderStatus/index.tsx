import { Icon } from '@iconify/react';
import { Button, Typography } from '@mui/material';
import Box from '@mui/material/Box';
import { useTranslation } from 'react-i18next';
import { useSnackbar } from 'notistack';
import { useState } from 'react';
import { updatePaymentStatus } from 'services/orderApi';
import { IOrder } from 'types/order';
import CustomShippingDetail from './style';

type ShippingDetailPropType = {
  order: IOrder;
  onOrderUpdate?: () => void;
};

const OrderStatus = (props: ShippingDetailPropType) => {
  const { t } = useTranslation();
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(false);
  const { status, paymentStatus, transactionNo, payDate, coupon, paymentType, _id } = props.order;

  const getStatusTranslation = (statusValue: string | undefined) => {
    if (!statusValue) {
      return t('pages/orders:pending', { defaultValue: 'Pending' });
    }
    const statusKey = statusValue.toLowerCase();
    return t(`pages/orders:${statusKey}`, { defaultValue: statusValue });
  };

  const getPaymentStatusTranslation = (paymentStatusValue: string | undefined) => {
    if (!paymentStatusValue) {
      return t('pages/orders:paymentStatusUnpaid', { defaultValue: 'Unpaid' });
    }
    if (paymentStatusValue === 'paid') {
      return t('pages/orders:paymentStatusPaid', { defaultValue: 'Paid' });
    }
    return t('pages/orders:paymentStatusUnpaid', { defaultValue: 'Unpaid' });
  };

  const handleMarkAsPaid = async () => {
    if (!_id) return;
    
    setLoading(true);
    try {
      const response = await updatePaymentStatus(_id, 'paid');
      if (response.data.success) {
        enqueueSnackbar('Payment status updated to paid', {
          variant: 'success',
        });
        // Refresh order data
        if (props.onOrderUpdate) {
          props.onOrderUpdate();
        } else {
          // Reload page if no callback provided
          window.location.reload();
        }
      }
    } catch (error: any) {
      enqueueSnackbar(
        error.response?.data?.message || 'Failed to update payment status',
        { variant: 'error' }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <CustomShippingDetail>
      <>
        <Box className='header__bx'>
          <Icon icon='ri:map-pin-line' className='text-[#878A99]' />
          <Typography className='header__text'>{t('pages/orders:orderStatus', { defaultValue: 'Order Status' })}</Typography>
        </Box>
        <Box className='p-4'>
          <Typography className='content__text'>
            {t('pages/orders:orderStatusLabel', { defaultValue: 'Order status' })}: {getStatusTranslation(status || undefined)}
          </Typography>
          <Typography className='content__text'>
            {t('pages/orders:paymentStatus', { defaultValue: 'Payment status' })}: {getPaymentStatusTranslation(paymentStatus || undefined)}
          </Typography>
          {transactionNo && (
            <Typography className='content__text'>
              {t('pages/orders:transactionNo', { defaultValue: 'Transaction number' })}: {transactionNo}
            </Typography>
          )}
          {payDate && (
            <Typography className='content__text'>
              {t('pages/orders:payDate', { defaultValue: 'Payment date' })}: {payDate}
            </Typography>
          )}
          {coupon && (
            <Typography className='content__text'>
              Coupon: <span className='font-semibold text-green-600'>{coupon.code}</span> ({coupon.discount}% off)
            </Typography>
          )}
          
          {/* Mark as Paid button for cash orders */}
          {paymentType === 'cash' && paymentStatus === 'unpaid' && (
            <Box className='mt-4 pt-4 border-t border-gray-200'>
              <Button
                variant='contained'
                color='success'
                fullWidth
                onClick={handleMarkAsPaid}
                disabled={loading}
                startIcon={<Icon icon='ri:money-dollar-circle-line' />}
              >
                {loading ? 'Updating...' : 'Mark as Paid'}
              </Button>
              <Typography className='text-xs text-gray-500 mt-2 text-center'>
                Click to mark this cash order as paid. Order will be auto-confirmed.
              </Typography>
            </Box>
          )}
        </Box>
      </>
    </CustomShippingDetail>
  );
};

export default OrderStatus;
