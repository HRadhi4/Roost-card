# Roost icons, seventh set: places and tools for Roost File Manager.
# Drawn the pack's way: the same house and folder shapes as "home" and "folder", one plain object each,
# and the soft fill on the object's main body.
FOLDER = '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.8l2 2.2h7.2A2.5 2.5 0 0 1 21 9.7v7.8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/><path d="M3 10.5h18"/>'
FOLDER_TONE = '<path d="M3 10.5h18v7a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>'
HOUSE = '<path d="M3.5 10.5 12 3.5l8.5 7V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19z"/>'
ICONS7 = {
 "home-config": ("home assistant config settings yaml files", HOUSE + '<rect x="7.5" y="11" width="9" height="6.5" rx="1.2"/><path d="M10.7 12.9l-1.3 1.35 1.3 1.35M13.3 12.9l1.3 1.35-1.3 1.35"/>',
                 '<rect x="7.5" y="11" width="9" height="6.5" rx="1.2"/>'),
 "media": ("media pictures videos sounds library", '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3.5 16.5l4.5-4.5 3.5 3.5 2.5-2.5 6.5 6"/><circle cx="16" cy="9" r="1.6"/>',
           '<path d="M3.5 16.5l4.5-4.5 3.5 3.5 2.5-2.5 6.5 6V19H3.5z"/>'),
 "folder-shared": ("shared folder share other apps", FOLDER + '<circle cx="12" cy="13.4" r="1.5"/><path d="M9.3 18a2.8 2.8 0 0 1 5.4 0"/>', FOLDER_TONE),
 "backup": ("backup backups restore save copy archive box", '<rect x="3" y="4" width="18" height="5" rx="1.5"/><path d="M4.5 9v9.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V9"/><path d="M10 13h4"/>',
            '<rect x="3" y="4" width="18" height="5" rx="1.5"/>'),
 "folder-apps": ("app settings apps folder add-on configs", FOLDER + '<path d="M9.6 13.1h.9M13.5 13.1h.9M9.6 16.6h.9M13.5 16.6h.9"/>', FOLDER_TONE),
 "certificate": ("certificate ssl security badge", '<path d="M14 18.5H6.5A2.5 2.5 0 0 1 4 16V6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5V10"/><path d="M7.5 8h9M7.5 11.5h5"/><circle cx="17" cy="14.5" r="2.8"/><path d="M15.6 17v3.5l1.4-1 1.4 1V17"/>',
                 '<circle cx="17" cy="14.5" r="2.8"/>'),
 "network-drive": ("network nas ftp sftp server drive", '<rect x="4" y="3.5" width="16" height="10" rx="2.5"/><path d="M7.5 8.5h5"/><circle cx="16" cy="8.5" r=".9"/><path d="M12 13.5v3.5M4 20h5.5M14.5 20H20"/><circle cx="12" cy="19.5" r="2"/>',
                   '<rect x="4" y="3.5" width="16" height="10" rx="2.5"/>'),
 "sort": ("sort order view arrange", '<path d="M6 8h7M6 12h5M6 16h3.5M16 7v10M14 15l2 2 2-2"/>', '<rect x="3" y="4" width="18" height="16" rx="3"/>'),
}
