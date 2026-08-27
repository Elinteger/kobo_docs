// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Kobo Modding',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
			sidebar: [
				{
					label: 'Basics',
					items: [
						{ label: 'Installing KoReader', slug: 'basics/installing'},
						{ label: 'Adding new books with Calibre', slug: 'basics/calibre' },
					]
				},
				{
					label: 'Customizing KoReader',
					items: [
						{ label: 'Changing the UI', slug: 'koreader/ui' },
						{ label: 'Other Plugins', slug: 'koreader/plugins' },
					]
				},
				{
					label: 'Customizing your Kobo',
					items: [
						{label: 'External Options', slug: 'kobo/external_options'},
						{ label: 'My external Setup', slug: 'kobo/my_setup' },
					]
				}

			],
		}),
	],
});
