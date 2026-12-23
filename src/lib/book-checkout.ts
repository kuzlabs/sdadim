/**
 * Оплата учебника прямо на sdadim.eu. Отдельно от uchebnik.ts, чтобы в браузер не попало оглавление.
 * token — публичный клиентский токен Paddle (только открывает окно оплаты), priceId — как PADDLE_PRICE_IDS.book в Skilyapp.
 * enabled включать, только когда sdadim.eu одобрен в Paddle и paddle-webhook принимает оплату без аккаунта:
 * иначе деньги спишутся, а учебник не откроется.
 */
export const BOOK_CHECKOUT = {
  enabled: false as boolean,
  token: "live_d6cb67239b632a2a869370cdd71",
  priceId: "pri_01mahvjetcr1hkaz7txvfh6et4",
};
