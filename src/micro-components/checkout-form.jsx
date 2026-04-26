import axiosInstance from "@/services/axiosInstance";
import { usePlans } from "@/store/store";
import {
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Loader2, CreditCard, ShieldCheck } from "lucide-react";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState("");
  const { plan, setPlan } = usePlans();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    setPaymentStatus("");

    if (!stripe || !elements) {
      setErrorMessage("Payment system is not ready. Please try again.");
      return;
    }

    setIsLoading(true);
    setPaymentStatus("Processing your payment...");

    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/checkout/success`,
        },
        redirect: "if_required",
      });

      if (error) {
        throw new Error(error.message);
      }

      setPaymentStatus("Updating your subscription...");
      
      await axiosInstance.put("/users/subscription", {
        plan: plan,
        paymentIntentId: paymentIntent.id,
      });

      setPaymentStatus("Payment successful! Redirecting...");
      setTimeout(() => {
        window.location.href = `${window.location.origin}/checkout/success`;
      }, 1000);

    } catch (error) {
      console.error("Payment failed:", error);
      setErrorMessage(
        error.message || "Something went wrong. Please try again."
      );
      setPaymentStatus("");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full space-y-6">
      <div className="space-y-4">
        {/* Payment Security Notice */}
        <div className="flex items-center gap-2 p-4 bg-green-50 rounded-lg border border-green-100">
          <ShieldCheck className="w-5 h-5 text-green-500" />
          <p className="text-sm text-green-700">
            Your payment is secured with bank-level encryption
          </p>
        </div>

        {/* Payment Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="p-4 border rounded-lg bg-gray-50">
              <PaymentElement />
            </div>

            {/* Order Summary */}
            <div className="p-4 border rounded-lg space-y-2">
              <h3 className="font-semibold text-gray-700">Order Summary</h3>
              <div className="flex justify-between text-sm">
                <span>{plan === "pro" ? "Pro Plan" : "Basic Plan"}</span>
                <span className="font-medium">
                  ${plan === "pro" ? "19" : "9"}/month
                </span>
              </div>
            </div>

            {/* Status Messages */}
            {paymentStatus && (
              <div className="flex items-center gap-2 text-sm text-blue-600">
                <Loader2 className="w-4 h-4 animate-spin" />
                {paymentStatus}
              </div>
            )}

            {errorMessage && (
              <Alert variant="destructive">
                <AlertDescription>{errorMessage}</AlertDescription>
              </Alert>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={!stripe || isLoading}
              className="w-full h-12 text-base"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  Pay ${plan === "pro" ? "19" : "9"}
                </div>
              )}
            </Button>
          </div>
        </form>

        {/* Terms and Conditions */}
        <p className="text-xs text-gray-500 text-center">
          By subscribing, you agree to our Terms of Service and authorize regular charges to your payment method.
          You can cancel anytime.
        </p>
      </div>
    </div>
  );
};

export default CheckoutForm;