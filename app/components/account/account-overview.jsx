"use client";

import { useShop } from "../context/ShopContext";
import ProfileLink from "./profile-link";
import QuickActionsGrid from "./quick-actions-grid";
import AddressBookLink from "./address-book-link";
import { quickActions as quickActionsBase } from "../../data/account-page-data";

export default function AccountOverview() {
  const { openLogin } = useShop();

  const isLoggedIn = false;
  const user = null;

  const quickActions = quickActionsBase.map((action) =>
    action.action === "openLogin" ? { ...action, onClick: openLogin } : action,
  );

  return (
    <>
      <ProfileLink isLoggedIn={isLoggedIn} user={user} onLogin={openLogin} />
      <QuickActionsGrid actions={quickActions} />
      {isLoggedIn && <AddressBookLink />}
    </>
  );
}
