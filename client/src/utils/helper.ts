import { Order, OrderProduct } from '../types/order';
import { Product } from '../types/product';
import { User } from '../types/user';
import { DistrictType, ProvinceType, WardType } from '../types/shipping';
// formatDates has 3 options:  'datetime' to display date(String type) and time, 'date' to display only date(String type), default if option is not define, month will display as number
export const formatDates = (date: string, option?: string) => {
  const data = new Date(date);
  if (option === 'datetime') {
    return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(
      data,
    );
  } else if (option === 'date') {
    return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(data);
  } else {
    return new Intl.DateTimeFormat('en-US').format(data);
  }
};

export const setValueInSession = (key: string, value: string) => {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(key, value);
  }
};
export const removeValueInSession = (key: string) => {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(key);
  }
};

export const getValueFromSession = (key: string) => {
  if (typeof window !== 'undefined') {
    const value = sessionStorage.getItem(key) || '';
    return value;
  }
  return '';
};

export const createProductCode = (productName: string) => {
  const characters: string[] = productName.split(' ').map((letter: string) =>
    letter
      .charAt(0)
      .toUpperCase()
      // remove all special unicode characters in string
      .replace(/[^\w ]/g, '')
      .trim(),
  );
  const randomNumber = Math.floor(Math.random() * 10000);
  return characters.join('') + randomNumber;
};
export const setValueInLocalStorage = (key: string, value: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(value));
  }
};
export const removeValueInLocalStorage = (key: string) => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(key);
  }
};
export const getValueFromLocalStorage = (key: string) => {
  if (typeof window !== 'undefined') {
    const value: string | null = localStorage.getItem(key);
    return value ? JSON.parse(value) : '';
  }
  return '';
};

export function formatProductList(productList: Product[]) {
  return productList.map((item: Product) => ({
    ...item,
    id: item._id,
    product: {
      url: item.images !== undefined ? item?.images[0]?.url : '',
      name: item.name,
      subcategory: item.subcategory?.name,
    },
  }));
}

export function formatOrderList(orderList: Order[]) {
  return orderList.map((item: Order) => {
    const quantities = item.products.reduce(
      (total: number, product: OrderProduct) => total + product.quantity,
      0,
    );

    return {
      ...item,
      id: item._id,
      code: item.code,
      name: item.customerInfo.fullname,
      address: item.customerInfo.address,
      phone: item.customerInfo.phone,
      email: item.customerInfo.email,
      dateCreated: item.createdAt,
      quantities: quantities,
      paymentType: item.paymentType,
      paymentStatus: item.paymentStatus,
    };
  });
}

export function formatUserDropDownList(userList: User[]) {
  const list = userList.map((item: User) => ({
    _id: item._id,
    name: item.username,
  }));
  return list;
}

export function formatProvinceDropDownList(provinceList: ProvinceType[]) {
  const list = provinceList.map((item: ProvinceType) => ({
    _id: item.ProvinceID,
    name: item.ProvinceName,
  }));
  return list;
}

export function formatDistrictDropdownList(districtList: DistrictType[]) {
  const list = districtList.map((item: DistrictType) => ({
    _id: item.DistrictID,
    name: item.DistrictName,
  }));
  return list;
}

export function formatWardDropdownList(wardList: WardType[]) {
  const list = wardList.map((item: WardType) => ({
    _id: item.WardCode,
    name: item.WardName,
  }));
  return list;
}
