import type { Metadata } from "next";
import { AccountView } from "./account-view";

export const metadata: Metadata = {
  title: "Tu cuenta · Traguix",
};

// Inicio de sesión y registro del cliente.
export default function AccountPage() {
  return <AccountView />;
}
