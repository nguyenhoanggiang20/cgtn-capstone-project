import { Box, Typography } from '@mui/material';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useState } from 'react';
import { IOrder, OrderProductsType } from 'types/order';
import Table from './../../../ui/Table/index';
import CustomProductTable from './style';
import { Link } from 'react-router-dom';
import { ProductDataType } from 'types/product';
type ProductTablePropType = {
  order: IOrder;
};

type CustomOrderProductType = {
  id: string;
  price: number;
  product: ProductDataType;
  quantity: number;
  rating: number;
  total: number;
  _id: string;
};

const ProductTable = (props: ProductTablePropType) => {
  const [currentPage, setCurrentPage] = useState(1);
  const onChangePage = (page: number) => {
    setCurrentPage(page);
  };

  const rows: CustomOrderProductType[] =
    props.order &&
    props.order?.products?.map((item: OrderProductsType) => ({
      ...item,
      price: item.product.price,
      id: item._id,
      rating: item.product.rating ? item.product.rating : 0,
      total: item.product.price * item.quantity,
    }));

  const columns: GridColDef[] = [
    {
      field: 'product',
      sortable: false,
      flex: 1,
      minWidth: 500,
      headerName: 'Product details',
      renderCell: (params: GridRenderCellParams) => (
        <Link to={'/products/' + params.value._id} className='flex gap-4 items-center'>
          <img src={params.value.images[0].url} className='w-16 h-16 bg-[rgba(243,246,249)]' />
          <Typography className='text-[15px] text-[#405189] font-medium'>
            {params.value.name}
          </Typography>
        </Link>
      ),
    },
    {
      field: 'price',
      sortable: false,
      minWidth: 100,
      headerName: 'Item price',
    },
    {
      field: 'quantity',
      sortable: false,
      minWidth: 100,
      headerName: 'Quantity',
    },
    {
      field: 'rating',
      sortable: false,
      minWidth: 100,
      headerName: 'Rating',
    },
    {
      field: 'total',
      sortable: false,
      minWidth: 120,
      headerName: 'Total Amount',
    },
  ];

  const calculateTotalPrice = () => {
    // Use subtotal from server if available, otherwise calculate from products
    if (props.order?.subtotal !== undefined && props.order?.subtotal !== null) {
      return props.order.subtotal;
    }
    let totalPrice = 0;
    rows &&
      rows.forEach((item: CustomOrderProductType) => {
        totalPrice += item.total;
      });
    return totalPrice;
  };

  const calculateDiscount = () => {
    // Use discountAmount from server if available, otherwise calculate from coupon
    if (props.order?.discountAmount !== undefined && props.order?.discountAmount !== null) {
      return props.order.discountAmount;
    }
    return props.order?.coupon
      ? Math.round((calculateTotalPrice() / 100) * props.order.coupon.discount)
      : 0;
  };

  const discount = calculateDiscount();
  const calculateFinalAmount = () => {
    // Use totalAmount from server if available, otherwise calculate
    if (props.order?.totalAmount !== undefined && props.order?.totalAmount !== null) {
      return props.order.totalAmount;
    }
    return calculateTotalPrice() - discount;
  };

  const displayDiscountPercent = () => {
    return props.order.coupon?.discount ? props.order.coupon.discount : 0;
  };

  const displayCouponCode = () => {
    return props.order.coupon?.code || '';
  };
  return (
    <CustomProductTable>
      <Box className='p-4'>
        <Typography>Order {props.order?._id}</Typography>
      </Box>
      <Box className='flex items-end flex-col'>
        <Table
          onChangeRowsPerPage={() => {}}
          columns={columns}
          rows={rows ? rows : []}
          currentPage={currentPage}
          // total pages on pagination
          totalPage={4}
          // amount of items will be showed on table
          pageSize={5}
          onChangePage={onChangePage}
        />
        <Box className='w-[381px] p-4 '>
          <Box className='totalItem'>
            <Typography className='totalText'>Subtotal</Typography>
            <Typography className='totalText'>${calculateTotalPrice()}</Typography>
          </Box>
          {props.order?.coupon && discount > 0 && (
            <Box className='totalItem border-b border-[#e9ebec] border-dashed'>
              <Typography className='totalText'>
                Discount ({displayCouponCode()} - {displayDiscountPercent()}%):
              </Typography>
              <Typography className='totalText text-red-600'>{`-${discount.toLocaleString()}`}</Typography>
            </Box>
          )}
          <Box className='totalItem'>
            <Typography className='totalText'>Total</Typography>
            <Typography className='totalText'>${calculateFinalAmount()}</Typography>
          </Box>
        </Box>
      </Box>
    </CustomProductTable>
  );
};

export default ProductTable;
