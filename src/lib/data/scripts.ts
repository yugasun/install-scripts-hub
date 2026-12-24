import type { RawScript } from '../types';

export const rawScripts: RawScript[] = [
	{
		id: 'chsrc',
		url: 'chsrc.sh',
		sourceUrl: 'https://github.com/RubyMetric/chsrc',
		translations: {
			en: {
				name: 'Change Source',
				description: 'Change Source everywhere for every software package',
			},
			zh: {
				name: 'Change Source',
				description: '换源工具 - 为各种软件包更换国内镜像源',
			},
		},
	},
	{
		id: 'fnm',
		url: 'fnm.sh',
		sourceUrl: 'https://github.com/Schniz/fnm',
		translations: {
			en: {
				name: 'fnm',
				description: 'Fast Node Manager - A fast and simple Node.js version manager',
			},
			zh: {
				name: 'fnm',
				description: '快速 Node 管理器 - 快速且简单的 Node.js 版本管理工具',
			},
		},
	},
	{
		id: 'oh-my-zsh',
		url: 'oh-my-zsh.sh',
		sourceUrl: 'https://github.com/ohmyzsh/ohmyzsh',
		translations: {
			en: {
				name: 'Oh My Zsh',
				description: 'Oh My Zsh framework for managing Zsh configuration',
			},
			zh: {
				name: 'Oh My Zsh',
				description: 'Oh My Zsh - Zsh 配置管理框架',
			},
		},
	},
	{
		id: 'sdkman',
		url: 'sdkman.sh',
		sourceUrl: 'https://github.com/sdkman/sdkman-cli',
		translations: {
			en: {
				name: 'SDKMAN',
				description: 'Software Development Kit Manager',
			},
			zh: {
				name: 'SDKMAN',
				description: '软件开发工具包管理器',
			},
		},
	},
	{
		id: 'uv',
		url: 'uv.sh',
		sourceUrl: 'https://github.com/astral-sh/uv',
		translations: {
			en: {
				name: 'uv',
				description: 'Python package manager - A faster Python package installer',
			},
			zh: {
				name: 'uv',
				description: 'Python 包管理器 - 更快的 Python 包安装工具',
			},
		},
	},
	{
		id: 'tailscale',
		url: 'tailscale.sh',
		sourceUrl: 'https://tailscale.com/download',
		translations: {
			en: {
				name: 'tailscale',
				description: 'Tailscale CLI - Secure network connectivity tool',
			},
			zh: {
				name: 'tailscale',
				description: 'Tailscale 命令行工具 - 安全的网络连接工具',
			},
		},
	},
	{
		id: 'ghosts',
		url: 'ghosts.sh',
		sourceUrl: 'https://github.com/521xueweihan/GitHub520',
		translations: {
			en: {
				name: 'Github Hosts',
				description: 'GitHub Hosts - Speed up GitHub access',
			},
			zh: {
				name: 'Github Hosts',
				description: 'GitHub Hosts - 加速 GitHub 访问工具',
			},
		},
	},
	{
		id: 'mise',
		url: 'mise.sh',
		sourceUrl: 'https://mise.jdx.dev/',
		translations: {
			en: {
				name: 'mise',
				description: 'Dev tools, environment variables, and tasks in one CLI',
			},
			zh: {
				name: 'mise',
				description: '统一管理开发工具、环境变量和任务的命令行工具',
			},
		},
	},
	{
		id: 'tern',
		url: 'tern.sh',
		sourceUrl: 'https://github.com/stencil-hq/tern',
		translations: {
			en: {
				name: 'Tern',
				description: 'An open-source native terminal and workspace',
			},
			zh: {
				name: 'Tern',
				description: '开源原生终端与工作区',
			},
		},
	},
	{
		id: 'netbird',
		url: 'netbird.sh',
		sourceUrl: 'https://github.com/netbirdio/netbird',
		translations: {
			en: {
				name: 'Netbird',
				description: 'Netbird - Secure networking tool for teams',
			},
			zh: {
				name: 'Netbird',
				description: 'Netbird - 为团队提供的安全网络连接工具',
			},
		},
	},
	{
		id: 'aliasmode',
		url: 'aliasmode.sh',
		sourceUrl: 'https://github.com/aliasmode/aliasmode',
		command: 'curl -fsSL {scriptUrl} | bash -s -- --version 0.1.0-beta.77',
		translations: {
			en: {
				name: 'aliasmode',
				description: 'AliasMode - Free, open-source antidetect browser and local profile manager for macOS',
			},
			zh: {
				name: 'aliasmode',
				description: 'AliasMode - 免费开源的反检测浏览器与本地多账号配置管理器（macOS）',
			},
		},
	},
];
