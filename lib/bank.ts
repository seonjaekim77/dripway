export const BANK = {
  bank: '토스뱅크',
  account: '1002-2687-2921',
  holder: '김선재',
  deadlineHours: 24,
};

export const ORDER_STEPS = ['입금대기', '입금확인', '배송준비', '배송중', '배송완료'] as const;
export type OrderStatus = (typeof ORDER_STEPS)[number];