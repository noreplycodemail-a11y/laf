export const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export const openRazorpayCheckout = ({
  order,
  userInfo,
  onSuccess,
  onFailure,
  onDismiss,
}) => {
  const options = {
    key: order.key_id,
    amount: order.amount,
    currency: order.currency || "INR",
    name: order.name || "Lucknow Architecture Festival",
    description: order.description || "Registration Fee",
    order_id: order.order_id,
    prefill: order.prefill || userInfo,
    theme: { color: "#a92200" },
    handler: onSuccess,
    modal: {
      ondismiss: onDismiss,
      escape: false,
      confirm_close: true,
    },
  };

  const rzp = new window.Razorpay(options);
  rzp.on("payment.failed", onFailure);
  rzp.open();
};