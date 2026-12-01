# Changelog

## [0.2.1](https://github.com/jaysqvl/spider/compare/v0.2.0...v0.2.1) (2026-12-01)


### Bug Fixes

* **deps:** patch expansion and ID tooling with bounded safety controls ([#8](https://github.com/jaysqvl/spider/issues/8)) ([249f404](https://github.com/jaysqvl/spider/commit/249f404d5b407dbcf234c60d10e80cf662cbfce3))
* **deps:** patch Rustls record-boundary validation ([#12](https://github.com/jaysqvl/spider/issues/12)) ([8c1da89](https://github.com/jaysqvl/spider/commit/8c1da893babdf4c54cb5d8c6a93d490a3d61ee08))
* **deps:** qualify patched Vite and Vitest toolchain together ([#15](https://github.com/jaysqvl/spider/issues/15)) ([f71180c](https://github.com/jaysqvl/spider/commit/f71180cf0c3038fe455a4bec45245a86ffd74d8c))
* **deps:** repair audit graph and cover dependency boundaries ([#11](https://github.com/jaysqvl/spider/issues/11)) ([63a45ca](https://github.com/jaysqvl/spider/commit/63a45ca840f5c0d6a45e03a593527191aa427a32))
* **deps:** restore the frontend audit and patch rustls ([#17](https://github.com/jaysqvl/spider/issues/17)) ([4c7153d](https://github.com/jaysqvl/spider/commit/4c7153daf2a019f0668576202db80f0da141672b))
* **release:** resolve draft by release id ([fda1a21](https://github.com/jaysqvl/spider/commit/fda1a210eb7a028ead7f8bd2e5d46eba95a76dbe))
* **release:** use supported intel macos runner ([6bab4b3](https://github.com/jaysqvl/spider/commit/6bab4b3bf91e718c4a73b2ae5e37951c8e07a7fe))
* upgrade Tauri and its native dependency stack ([#18](https://github.com/jaysqvl/spider/issues/18)) ([2efa494](https://github.com/jaysqvl/spider/commit/2efa494bb4d4ba23413978b44c608809ddd6127a))


### Documentation

* showcase Spider gameplay and desktop features ([a4750cc](https://github.com/jaysqvl/spider/commit/a4750cc2b15c1bcd22cc96fa5e851d73cc7f21b4))


### Build System

* **deps:** bump @vitest/mocker and vitest ([#6](https://github.com/jaysqvl/spider/issues/6)) ([3512fab](https://github.com/jaysqvl/spider/commit/3512fab2ee92f55495ac70a0f48953cd22e14bb6))
* **deps:** refresh blocked npm security updates on current main ([#7](https://github.com/jaysqvl/spider/issues/7)) ([4b03979](https://github.com/jaysqvl/spider/commit/4b039795968865734853552269271f3083861173))

## [0.2.0](https://github.com/jaysqvl/spider/compare/v0.1.6...v0.2.0) (2026-08-13)


### Features

* **cards:** render scalable SVG card faces ([46db0d0](https://github.com/jaysqvl/spider/commit/46db0d03a5028d6ff9c7c6660913701909c49b01))
* **data:** persist lifetime scores and card face settings ([c68398d](https://github.com/jaysqvl/spider/commit/c68398d784feef732577aa477fec088132e29af2))
* **dev:** add diagnostics report export ([5f2bad1](https://github.com/jaysqvl/spider/commit/5f2bad156f7b4132ad6ce22511c95ed71ecf3d41))
* **dev:** add gameplay stress state tools ([940c4c3](https://github.com/jaysqvl/spider/commit/940c4c3e104fc82974ddeea538caf5ab99aecc39))
* **game:** add smart run movement helpers ([8b7a960](https://github.com/jaysqvl/spider/commit/8b7a9605d2abbdf6d5b9adf648906aeb56f67596))
* improve card face readability ([0a3a0b3](https://github.com/jaysqvl/spider/commit/0a3a0b3bcd2fbb2c1bf976191c9e665e897619ec))
* **ui:** polish responsive gameplay experience ([3e16857](https://github.com/jaysqvl/spider/commit/3e1685748fd47591a1aaa7705912bb224ac521e0))


### Bug Fixes

* **cards:** keep card indexes visually consistent ([6f6b17a](https://github.com/jaysqvl/spider/commit/6f6b17aecaf1a14b9716a18adae9eb6aec080513))
* **ci:** install workflow verifier dependencies ([7bc5827](https://github.com/jaysqvl/spider/commit/7bc58271d1b426322a1db9273e2e992ecd51b9cd))
* **ci:** make dev release condition parseable ([0d243ee](https://github.com/jaysqvl/spider/commit/0d243ee0f2b8325e886cf7b4e2258373fdaaf52d))
* **ci:** validate workflow yaml before release ([cfd933e](https://github.com/jaysqvl/spider/commit/cfd933e591031b2a1ef4918af911dd7bb1d8b7f7))
* handle windows dev release lockfile rewrites ([ee00fe3](https://github.com/jaysqvl/spider/commit/ee00fe33b06d6ffd5c9ce65a8d95181a5cd38871))
* **layout:** align stack spacing with rendered card scale ([6882271](https://github.com/jaysqvl/spider/commit/68822719d650364ff0f9a450d14bfb29a35ae00a))
* **layout:** cap ultrawide card growth for long runs ([7e61f47](https://github.com/jaysqvl/spider/commit/7e61f47c6d35fdcf70920b68168d12d3057e642f))
* **layout:** keep narrow resource dock on bottom ([7797c69](https://github.com/jaysqvl/spider/commit/7797c692cb1433f63c702ef0507632481dee7d49))
* **layout:** preserve face-up labels in tight stacks ([d873790](https://github.com/jaysqvl/spider/commit/d8737907912c371da1bc367299efd1de993db88c))
* **layout:** preserve readable short-board stacks ([212df9c](https://github.com/jaysqvl/spider/commit/212df9ce3e0d761a3e58300d689fd638a9db5dba))
* **layout:** resolve resource dock candidates deterministically ([29abea8](https://github.com/jaysqvl/spider/commit/29abea8ff2c17e8873a536a5a1f56690d18513a8))
* **layout:** restore generous stack spacing ([efb0519](https://github.com/jaysqvl/spider/commit/efb05199f0952a17e7afb2a831f8e90f49ab926e))
* **layout:** scale cards on spacious ultrawide boards ([bef2e19](https://github.com/jaysqvl/spider/commit/bef2e19cd16b7ebfac058c9291e7a5911c09999e))
* **layout:** stabilize responsive auto fit ([2649595](https://github.com/jaysqvl/spider/commit/26495957c64da59db4825e97f95f7b6d6e36ec8e))
* **layout:** stabilize ultrawide auto-fit resizing ([ff6838e](https://github.com/jaysqvl/spider/commit/ff6838ea92a6fb8aa8797d76750caf5521e3303a))
* **layout:** stop resource dock auto-fit oscillation ([d63cd0f](https://github.com/jaysqvl/spider/commit/d63cd0f423117b82ee198c36143f71a64c1ae093))
* **layout:** synchronize auto-fit layout state ([ccb2ad4](https://github.com/jaysqvl/spider/commit/ccb2ad474f3e66b81651143ee66fd67e54f2dbeb))


### Tests

* **layout:** add browser resize matrix ([6192db3](https://github.com/jaysqvl/spider/commit/6192db3a9da6fca79a2ca49babd9f7b8024d9caa))
* **layout:** assert ultrawide dock settles ([6bd07d0](https://github.com/jaysqvl/spider/commit/6bd07d05a96d51c0ee281634687f762d203f1af2))
* **layout:** measure exposed stack reveal bands ([8d60bda](https://github.com/jaysqvl/spider/commit/8d60bda4a67e03c649978c0a79bfd6c5ad2284a1))
* **layout:** tune short ultrawide reveal guard ([7dd4d06](https://github.com/jaysqvl/spider/commit/7dd4d064c7a91fa08a2fba9b4a5df1eb6b6f27be))


### Documentation

* **release:** clarify dev build wording ([b0bffa2](https://github.com/jaysqvl/spider/commit/b0bffa2a6cafbb2d83cd849c6e2ec3e9ab129e51))


### Continuous Integration

* add commit-based release notes ([0f07e05](https://github.com/jaysqvl/spider/commit/0f07e05e4e03eddb5205abcd909ed9171a4aa7e3))
* add dev release channel ([f0cf912](https://github.com/jaysqvl/spider/commit/f0cf91216a9570d1be9351834a9c1070ee426cff))
* **release:** automate stable releases with release-please ([83a8733](https://github.com/jaysqvl/spider/commit/83a8733821a41158cd2fbdde49b50675f15533ce))


### Maintenance

* **release:** prepare 0.2.0 dev line ([22e2977](https://github.com/jaysqvl/spider/commit/22e29776dfbfe64d70a211aaba7ae206af4f1ce7))
