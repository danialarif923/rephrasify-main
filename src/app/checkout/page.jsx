// "use client";
// import { loadStripe } from "@stripe/stripe-js";
// import { Elements } from "@stripe/react-stripe-js";
// import { useState, useEffect } from "react";
// import CheckoutForm from "@/micro-components/checkout-form";
// import Loading from "@/components/component/loading";
// import { usePlans } from "@/store/store";
// import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Lock } from "lucide-react";


// // Move Stripe Promise outside component to prevent re-creation
// const stripePromise = loadStripe(
//   process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || ''
// );

// const CheckoutPage = () => {
//   const [clientSecret, setClientSecret] = useState("");
//   const [mounted, setMounted] = useState(false);
//   const { plan } = usePlans();

//   // Handle hydration mismatch
//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   useEffect(() => {
//     if (!mounted) return;

//     const fetchClientSecret = async () => {
//       try {
//         const res = await fetch("/api/create-payment-intent", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ amount: plan === "pro" ? "1900" : "900" }),
//         });
        
//         if (!res.ok) {
//           throw new Error(`HTTP error! status: ${res.status}`);
//         }
        
//         const data = await res.json();
//         setClientSecret(data.clientSecret);
//       } catch (error) {
//         console.error("Error fetching client secret:", error);
//       }
//     };

//     fetchClientSecret();
//   }, [plan, mounted]);

//   const options = {
//     clientSecret,
//     appearance: {
//       theme: "stripe", // 'flat' gives a cleaner design, you can customize further below
//       labels: "floating", // Makes labels float above the input fields
//       variables: {
//        colorPrimary: "#1A73E8",  // Professional blue primary color
//       colorText: "#212529",  // Dark gray text for better readability
//       colorBackground: "#FFFFFF",  // White background for inputs
//       colorDanger: "#D32F2F",  // Professional red for error messages
//       spacingUnit: "4px",  // Increased spacing for better layout
//       borderRadius: "8px",  // Smoother rounded corners for inputs
//       fontFamily: "Inter, sans-serif",  // Modern and professional font
//       fontSizeBase: "16px",  // Readable font size for inputs
//       colorSuccess: "#34A853",  // Success color for completed states
//       },
//       rules: {
//         ".Input": {
//         borderColor: "#CCCCCC",  // Subtle border color for a clean look
//         borderWidth: "1px",
//         padding: "12px",  // Improved padding for better touch experience
//       },
//       ".Input:focus": {
//         borderColor: "#1A73E8",  // Highlight input on focus
//         boxShadow: "0 0 4px rgba(26, 115, 232, 0.4)",  // Soft focus effect
//       },
//       ".Label": {
//         fontSize: "14px",  // Smaller font for labels
//         fontWeight: "600",  // Slightly bold for clear emphasis
//         color: "#6C757D",  // Professional gray label color
//       },
//       ".Error": {
//         fontSize: "14px",
//         color: "#D32F2F",
//       },
//       },
//     },
//   };

//   if (!mounted) {
//     return null;
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-purple-50 p-4">
//       <Card className="w-full max-w-2xl shadow-xl bg-white">
//         <CardHeader className="space-y-4">
//           <div className="flex items-center justify-center space-x-2">
//             <Lock className="w-5 h-5 text-green-500" />
//             <span className="text-sm text-gray-600 font-medium">Secure Checkout</span>
//           </div>
//           <CardTitle className="text-3xl font-bold text-center">
//             Complete Your Purchase
//           </CardTitle>
//           <CardDescription className="text-center text-gray-600">
//             You selected the{" "}
//             <Badge variant="outline" className="text-sm font-semibold">
//               {plan === "pro" ? "Pro Plan" : "Basic Plan"}
//             </Badge>
//             {" "}- ${plan === "pro" ? "19" : "9"}/month
//           </CardDescription>
//         </CardHeader>

//         <CardContent className="p-6">
//           {clientSecret ? (
//             <Elements stripe={stripePromise} options={options}>
//               <CheckoutForm />
//             </Elements>
//           ) : (
//             <div className="flex items-center justify-center h-40">
//               <Loading />
//             </div>
//           )}
//         </CardContent>

//         <CardFooter className="flex flex-col items-center justify-center p-6 bg-gray-50 gap-4 rounded-b-lg">
//           <div className="flex items-center space-x-2">
            
//             <span className="text-sm text-gray-500">Powered by Stripe</span>
//           </div>
//           <div className="text-xs text-gray-500 text-center max-w-md">
//             Your payment information is encrypted and secure. We never store your credit card details.
//           </div>
//         </CardFooter>
//       </Card>
//     </div>
//   );
// };

// export default CheckoutPage;

export default function CheckoutPage() {
  return <div>Checkout</div>;
}