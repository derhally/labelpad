# Changelog

## [0.9.1](https://github.com/derhally/labelpad/compare/v0.9.0...v0.9.1) (2026-12-06)


### Bug Fixes

* look for the printer's Bluetooth service again before saying it isn't a Niimbot ([#37](https://github.com/derhally/labelpad/issues/37)) ([522bce0](https://github.com/derhally/labelpad/commit/522bce06bc1261c5cd1f283f4a0fe06f2549d7ed))

## [0.9.0](https://github.com/derhally/labelpad/compare/v0.8.0...v0.9.0) (2026-12-06)


### Features

* recognise about 300 NIIMBOT rolls by the barcode on their RFID tag ([#36](https://github.com/derhally/labelpad/issues/36)) ([e12184f](https://github.com/derhally/labelpad/commit/e12184f543e52102dca8c0ef72bc2b3a34f6a9ef))


### Bug Fixes

* **deps:** drop the updater's zip support and update cookie for Dependabot alerts ([#34](https://github.com/derhally/labelpad/issues/34)) ([2e2b4ca](https://github.com/derhally/labelpad/commit/2e2b4ca309c00aeade6cea1df23a9218e910c4d5))

## [0.8.0](https://github.com/derhally/labelpad/compare/v0.7.0...v0.8.0) (2026-12-06)


### Features

* step through fonts with the up and down arrows ([#32](https://github.com/derhally/labelpad/issues/32)) ([1bc260d](https://github.com/derhally/labelpad/commit/1bc260d566697180a99f97649599f74294839f60))


### Bug Fixes

* let short label lengths like 40 × 20 mm be typed, and add it as an M3 size ([#30](https://github.com/derhally/labelpad/issues/30)) ([b067340](https://github.com/derhally/labelpad/commit/b067340bff51e37edd97ae4d3642c803a6761d3a))

## [0.7.0](https://github.com/derhally/labelpad/compare/v0.6.0...v0.7.0) (2026-10-26)


### Features

* fill to the guides, and snapping that lines up with the guides and other items ([#29](https://github.com/derhally/labelpad/issues/29)) ([b96e90f](https://github.com/derhally/labelpad/commit/b96e90f78933c946bc3085c86c8d79dd7bfddeee))


### Bug Fixes

* keep Date elements when opening a saved label ([#27](https://github.com/derhally/labelpad/issues/27)) ([81ac53b](https://github.com/derhally/labelpad/commit/81ac53bcad01b35ac047acfd912c7378dbe05c39))

## [0.6.0](https://github.com/derhally/labelpad/compare/v0.5.0...v0.6.0) (2026-10-26)


### Features

* drop the .niimbot file extension ([2163e23](https://github.com/derhally/labelpad/commit/2163e2381ba8998fec7cecd98be716498a6b00d3))
* QR code types, and every Lucide icon in the icon picker ([#22](https://github.com/derhally/labelpad/issues/22)) ([c9489a7](https://github.com/derhally/labelpad/commit/c9489a76b8feb62313994cba325fd1da6c67bac1))
* roomier settings window that shows the running version ([#24](https://github.com/derhally/labelpad/issues/24)) ([cabe7c0](https://github.com/derhally/labelpad/commit/cabe7c0086941344be26f8b4f47f53e411af332d))
* save labels to Documents\LabelPad by default, with a folder setting ([2163e23](https://github.com/derhally/labelpad/commit/2163e2381ba8998fec7cecd98be716498a6b00d3))
* start screen with new label and the 10 most recently modified labels ([2163e23](https://github.com/derhally/labelpad/commit/2163e2381ba8998fec7cecd98be716498a6b00d3))

## [0.5.0](https://github.com/derhally/labelpad/compare/v0.4.0...v0.5.0) (2026-10-25)


### Features

* remember window position and size, and add canvas zoom control ([#20](https://github.com/derhally/labelpad/issues/20)) ([171b7eb](https://github.com/derhally/labelpad/commit/171b7eb1a8d3d3a719f75acbd54d8759ed4526c3))

## [0.4.0](https://github.com/derhally/labelpad/compare/v0.3.0...v0.4.0) (2026-10-25)


### Features

* interface polish, underline, and always-visible text size ([#18](https://github.com/derhally/labelpad/issues/18)) ([58f4702](https://github.com/derhally/labelpad/commit/58f4702ffeabcbb1546a2708707b48f35935c64c))
* MCP server for AI agents, and fix M3 printing of blank space ([#19](https://github.com/derhally/labelpad/issues/19)) ([301ae03](https://github.com/derhally/labelpad/commit/301ae038a15edade3469730efb1ecabd53b952a2))
* tabs, quick connect and printer names ([#16](https://github.com/derhally/labelpad/issues/16)) ([8f7d6cd](https://github.com/derhally/labelpad/commit/8f7d6cdeb7978d6b1cd9171df355108d9a495713))

## [0.3.0](https://github.com/derhally/labelpad/compare/v0.2.0...v0.3.0) (2026-10-25)


### Features

* show a 1 mm safe-margin guide on the label ([#15](https://github.com/derhally/labelpad/issues/15)) ([307d652](https://github.com/derhally/labelpad/commit/307d65238e99cc4b8269257bc43f89c13a227dc6))
* support the Niimbot M3, drop or paste images and text, and open .labelpad files ([#13](https://github.com/derhally/labelpad/issues/13)) ([9ecc5aa](https://github.com/derhally/labelpad/commit/9ecc5aae5113a3df1606de5e5b5165c55516d212))

## [0.2.0](https://github.com/derhally/labelpad/compare/v0.1.0...v0.2.0) (2026-10-25)


### Features

* check GitHub releases weekly and offer to update ([#11](https://github.com/derhally/labelpad/issues/11)) ([682d17c](https://github.com/derhally/labelpad/commit/682d17cb70534bd41e7fb9be6ebae07f173710a0))

## 0.1.0 (2026-10-24)


### Features

* build installers for Windows, Mac and Linux with release-please ([0cb7ac1](https://github.com/derhally/labelpad/commit/0cb7ac19c1d46dae2c4f4f33a12bb195171ae21a))
* rename the app to LabelPad ([021166c](https://github.com/derhally/labelpad/commit/021166ce43d0ef905d62671b74a4f60c18d84565))
