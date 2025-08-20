"use client";

import {
  IconHelp,
  IconFileTypeHtml,
  IconReport,
  IconSearch,
  IconUserScan,
  IconFileSymlink,
  IconTemplate,
  IconReplace,
  IconLinkPlus,
  IconId,
  IconQrcode,
  IconDevicesStar,
  IconFileSettings,
  IconListDetails,
  IconBrandTrello,
  IconCategory,
  IconInfoSquare,
  IconWheel,
  IconBarcode,
  IconGift,
  IconBrowserCheck,
  IconAlignBoxLeftBottomFilled,
  IconCircuitPushbutton,
  IconRowInsertBottom,
  IconDirections,
  IconWorldPlus,
  IconUserCircle,
  IconFileCv,
  IconPasswordFingerprint,
  IconWorld,
  IconBrandTeams,
  IconReceiptDollar,
  IconBrandDatabricks,
  IconFileInvoice,
  IconShield,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react";
import { NavMain } from "./nav-main";
import { NavSecondary } from "./nav-secondary";
import { NavHelpers } from "./nav-helpers";
import { NavAdminMenu } from "./nav-admin-menu";


export default function NavMenuList() {
  const data = {
    navMain: [
      {
        title: "AMP & Landing Pages",
        url: "/dashboard/amp",
        icon: IconFileTypeHtml,
      },
      {
        title: "Biolink",
        url: "#",
        icon: IconUserScan,
        items: [
          {
            title: "Themes",
            url: "#",
            icon: IconReplace,
          },
          {
            title: "Templates",
            url: "#",
            icon: IconTemplate,
          },
        ],
      },
      {
        title: "Short Links",
        url: "#",
        icon: IconLinkPlus,
      },
      {
        title: "Files Links",
        url: "#",
        icon: IconFileSymlink,
      },
      {
        title: "Virtual Cards",
        url: "#",
        icon: IconId,
      },
      {
        title: "Qr Codes",
        url: "#",
        icon: IconQrcode,
      },
      {
        title: "Rate To Player",
        url: "#",
        icon: IconDevicesStar,
        items: [
          {
            title: "RTP Page Settings",
            url: "#",
            icon: IconFileSettings,
          },
          {
            title: "RTP Posts List",
            url: "#",
            icon: IconListDetails,
          },
          {
            title: "RTP Providers",
            url: "#",
            icon: IconBrandTrello,
          },
          {
            title: "RTP Categories",
            url: "#",
            icon: IconCategory,
          },
          {
            title: "RTP Guides",
            url: "#",
            icon: IconInfoSquare,
          },
        ],
      },
      {
        title: "Lucky Wheel",
        url: "#",
        icon: IconWheel,
        items: [
          {
            title: "Spin Page Settings",
            url: "#",
            icon: IconFileSettings,
          },
          {
            title: "Spin Code",
            url: "#",
            icon: IconBarcode,
          },
          {
            title: "Spin Prizes",
            url: "#",
            icon: IconGift,
          },
        ],
      },
      {
        title: "Nawala Check",
        url: "#",
        icon: IconBrowserCheck,
      },
      {
        title: "Widgets Buttons",
        url: "#",
        icon: IconAlignBoxLeftBottomFilled,
        items: [
          {
            title: "Link Button",
            url: "#",
            icon: IconCircuitPushbutton,
          },
          {
            title: "FAB Button",
            url: "#",
            icon: IconRowInsertBottom,
          },
        ],
      },
      {
        title: "Project",
        url: "#",
        icon: IconDirections,
      },
      {
        title: "Custom Domain List",
        url: "#",
        icon: IconWorldPlus,
      },
    ],

    navSecondary: [
      {
        title: "Accounts",
        icon: IconUserCircle,
        url: "#",
        items: [
          {
            title: "Profile",
            url: "/dashboard/profile",
            icon: IconFileCv,
          },
          {
            title: "Change Password",
            url: "/dashboard/profile/change-password",
            icon: IconPasswordFingerprint,
          },
        ],
      },
      {
        title: "Custom Domain",
        icon: IconWorld,
        url: "#",
      },
      {
        title: "Team Member",
        icon: IconBrandTeams,
        url: "#",
      },
      {
        title: "Billing",
        icon: IconReceiptDollar,
        url: "#",
        items: [
          {
            title: "Plans",
            url: "#",
            icon: IconBrandDatabricks,
          },
          {
            title: "Invoice",
            url: "#",
            icon: IconFileInvoice,
          },
          {
            title: "Payment Methods",
            url: "#",
            icon: IconReport,
          },
        ],
      },
    ],

    navAdminMenu: [
      {
        title: "Admin Dashboard",
        url: "#",
        icon: IconShield,
      },
      {
        title: "Blogs",
        url: "#",
        icon: IconUsers,
        items: [
          {
            title: "Blog Post",
            url: "#",
            icon: IconBrandDatabricks,
          },
          {
            title: "Blog Category",
            url: "#",
            icon: IconFileInvoice,
          },
        ],
      },
      {
        title: "Pages",
        url: "#",
        icon: IconUsers,
        items: [
          {
            title: "Main Page",
            url: "#",
            icon: IconBrandDatabricks,
          },
          {
            title: "Page List",
            url: "#",
            icon: IconFileInvoice,
          },

          {
            title: "Navigation",
            url: "#",
            icon: IconFileInvoice,
          },
        ],
      },

      {
        title: "User Management",
        url: "#",
        icon: IconUsers,
        items: [
          {
            title: "User list",
            url: "#",
            icon: IconBrandDatabricks,
          },
          {
            title: "",
            url: "#",
            icon: IconFileInvoice,
          },
        ],
      },
      {
        title: "System Settings",
        url: "/dashboard/admin/settings",

        icon: IconSettings,
        items: [
          {
            title: "Plans Settings",
            url: "#",
            icon: IconBrandDatabricks,
          },
          {
            title: "User Settings",
            url: "#",
            icon: IconBrandDatabricks,
          },
          {
            title: "Role Settings",
            url: "#",
            icon: IconFileInvoice,
          },
        ],
      },
    ],
    navHelpers: [
      {
        title: "Get Help",
        url: "#",
        icon: IconHelp,
      },
      {
        title: "Search",
        url: "#",
        icon: IconSearch,
      },
    ],
  };

  return (
    <>
      <NavMain items={data.navMain} />
      <NavSecondary items={data.navSecondary} className="flex-1" />
      <NavAdminMenu items={data.navAdminMenu} />
      <NavHelpers items={data.navHelpers} className="bottom-0" />
    </>
  );
}
