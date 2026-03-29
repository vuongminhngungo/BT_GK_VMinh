"use server";

export type PlaceOrderState = {
  ok: boolean;
  message: string;
  orderCode: string;
};

export async function placeOrderAction(
  _prevState: PlaceOrderState,
  formData: FormData,
): Promise<PlaceOrderState> {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();

  if (!fullName || !phone || !address) {
    return {
      ok: false,
      message: "Vui lòng nhập đầy đủ họ tên, số điện thoại và địa chỉ.",
      orderCode: "",
    };
  }

  const orderCode = `FV-${Date.now().toString().slice(-8)}`;

  return {
    ok: true,
    message: "Đặt hàng thành công.",
    orderCode,
  };
}
