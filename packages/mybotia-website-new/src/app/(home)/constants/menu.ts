import type { MenuDataType } from '@/sections/Menu/types';

export const MENU_DATA: MenuDataType = {
  navItems: [
    { label: 'Product', href: '/product' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Partners', href: '/partner' },
    { label: 'Why MyBotIA', href: '/why-mybotia' },
  ],
  socialLinks: [
    {
      ariaLabel: 'GitHub (opens in new tab)',
      href: 'https://github.com/eddigit/mybotia-crm',
      icon: 'github',
      label: '39.8K',
      showInDesktop: true,
      showInDrawer: true,
    },
    {
      ariaLabel: 'Discord (opens in new tab)',
      className: 'discord-link',
      href: 'https://discord.gg/cx5n4Jzs57',
      icon: 'discord',
      label: '5.6K',
      showInDesktop: true,
      showInDrawer: true,
    },
    {
      ariaLabel: 'LinkedIn (opens in new tab)',
      href: 'https://www.linkedin.com/company/mybotia',
      icon: 'linkedin',
      showInDesktop: false,
      showInDrawer: true,
    },
    {
      ariaLabel: 'X (opens in new tab)',
      href: 'https://x.com/mybotiacrm',
      icon: 'x',
      showInDesktop: false,
      showInDrawer: true,
    },
  ],
};
