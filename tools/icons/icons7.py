# Roost icons, seventh set: places and tools for Roost File Manager.
FOLDER = '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.8l2 2.2h7.2A2.5 2.5 0 0 1 21 9.7v7.8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>'
HOUSE = '<path d="M4 10.5L12 4l8 6.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/>'
ICONS7 = {
 "home-config": ("home assistant config settings yaml files", HOUSE + '<path d="M10.2 12.3l-1.9 1.9 1.9 1.9M13.8 12.3l1.9 1.9-1.9 1.9"/>',
                 '<path d="M4 10.5L12 4l8 6.5z"/>'),
 "media": ("media pictures videos sounds library", '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 16.5l4.5-4.5 3.5 3.5 2.5-2.5 6.5 6"/><circle cx="16" cy="9" r="1.6"/>',
           '<path d="M3.5 16.5l4.5-4.5 3.5 3.5 2.5-2.5 6.5 6V19H3.5z"/>'),
 "folder-shared": ("shared folder share other apps", FOLDER + '<circle cx="12" cy="12.4" r="1.9"/><path d="M8.6 17.8a3.4 3.4 0 0 1 6.8 0"/>',
                   '<path d="M3 5h6.3l2 2.2H3z"/>'),
 "backup": ("backup backups restore save copy", '<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4 4.5v3.5h3.5"/><rect x="9" y="9.5" width="6" height="5" rx="1.2"/><path d="M9 11.5h6"/>',
            '<rect x="9" y="9.5" width="6" height="5" rx="1.2"/>'),
 "folder-apps": ("app settings apps folder add-on configs", FOLDER + '<circle cx="12" cy="14.2" r="2"/><path d="M12 10.6v1.2M12 16.6v1.2M8.4 14.2h1.2M14.4 14.2h1.2M9.5 11.7l.8.8M13.7 15.9l.8.8M9.5 16.7l.8-.8M13.7 12.5l.8-.8"/>',
                 '<path d="M3 5h6.3l2 2.2H3z"/>'),
 "certificate": ("certificate ssl security badge", '<path d="M14 18.5H6.5A2.5 2.5 0 0 1 4 16V6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5V10"/><path d="M7.5 8h9M7.5 11.5h5"/><circle cx="17" cy="14.5" r="2.8"/><path d="M15.6 17v3.5l1.4-1 1.4 1V17"/>',
                 '<circle cx="17" cy="14.5" r="2.8"/>'),
 "network-drive": ("network nas ftp sftp server drive", '<rect x="4" y="3.5" width="16" height="10" rx="2.5"/><path d="M7.5 8.5h5"/><circle cx="16" cy="8.5" r=".9"/><path d="M12 13.5v3.5M4 20h5.5M14.5 20H20"/><circle cx="12" cy="19.5" r="2"/>',
                   '<rect x="4" y="3.5" width="16" height="10" rx="2.5"/>'),
 "sort": ("sort order view arrange", '<path d="M4 6h9M4 11h7M4 16h5"/><path d="M17.5 5v13M14.5 15.2l3 3 3-3"/>', '<path d="M14.5 15.2l3 3 3-3z"/>'),
}
