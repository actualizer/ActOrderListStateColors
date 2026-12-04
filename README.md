# ActOrderListStateColors

Gives the **Order status**, **Payment status** and **Delivery status** cells of the
Shopware 6 order overview a light background in the state's colour, so open or
problematic orders stand out at a glance.

## Requirements

- Shopware `>=6.7 <6.8`, tested with 6.7.16.2
- PHP 8.4 or higher

## Installation

### Via Composer (recommended)

```bash
composer require actualizer/order-list-state-colors
bin/console plugin:refresh
bin/console plugin:install --activate ActOrderListStateColors
bin/console cache:clear
```

### Manual

1. Download or clone this plugin into your `custom/plugins/` directory
2. Install and activate the plugin via CLI:
   ```bash
   bin/console plugin:refresh
   bin/console plugin:install --activate ActOrderListStateColors
   bin/console cache:clear
   ```

## Usage

There is nothing to configure. After activation, open **Orders > Overview**.

- The colour comes from Shopware's own state styling (the coloured dot in front of each
  state): grey for neutral states such as *Open*, blue for states in progress, green for
  completed ones, orange for partial or reminded ones and red for cancelled or failed ones.
  States added by other plugins are coloured the same way, using the style they register.
- The dot and the state name stay, so the state can still be read without telling the
  colours apart. Row hover and selection remain visible through the tint.
- Only the order overview is changed. The order detail page and the bulk edit dialog stay
  as they are.

## Support

For issues and feature requests, please use the GitHub issue tracker. Please report security vulnerabilities privately instead, as described in the [security policy](https://github.com/actualizer/ActOrderListStateColors/security/policy).

## License

This plugin is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Credits

Developed by Actualize

---

Made with ❤️ for the Shopware Community
