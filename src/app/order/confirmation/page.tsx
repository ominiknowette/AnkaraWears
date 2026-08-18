import type { Metadata } from "next";
import { ConfirmationPage } from "@/components/checkout/ConfirmationPage";
export const metadata: Metadata = { title: "Order confirmation" };
export default function Page() { return <ConfirmationPage />; }
