# GeoLab 3D — source and operation notes

GeoLab runs in the browser; no project API keys, paid geocoder, backend map service,
or billing account is required. It lazy-loads the pinned MapLibre renderer only
when the teacher opens GeoLab; the existing Smart Board tools remain available
when network data or WebGL fails. Public third-party service availability and terms
are not guaranteed. No paid fallback is configured.

| Component | Source / attribution |
| --- | --- |
| 3D renderer | [MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/), BSD-3-Clause; pinned version 5.24.0 via unpkg |
| Basemap | [OpenFreeMap](https://openfreemap.org/) Liberty style; © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), OpenMapTiles |
| Elevation | [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/) (Terrarium RGB encoding), open elevation datasets; [source-specific attribution](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) |
| India first-level boundaries | [geoBoundaries](https://www.geoboundaries.org/) gbOpen snapshot, source DataMeet, CC BY 2.5 India, metadata boundary year 2011 |
| India districts | geoBoundaries gbOpen snapshot, source Pathways Data / Local Government Directory, ODbL, metadata boundary year 2021 |
| Optional dated satellite imagery | [NASA EOSDIS GIBS](https://nasa-gibs.github.io/gibs-api-docs/), MODIS Terra corrected reflectance true colour, GoogleMapsCompatible Level 9. Coarse, cloud-covered or unavailable scenes are possible. |

Map-linked credits appear in the dialog and the image capture has visible attribution.
Administrative boundaries are reference data, not an official statement of present
legal boundaries. District-state associations are computed approximately by the
district interior point and state polygon. The Aravalli path and catalog camera
destinations are approximate teaching guides, not surveyed geometry. The 3D
surface uses digital elevation, not a photorealistic mesh / street-view panorama.
The 360° action rotates around a map center, and a larger relief multiplier is a
teaching exaggeration. Elevation profiles use currently available DEM tiles.
Search is a curated local catalog plus downloaded boundary names, not arbitrary
address geocoding. If boundary downloads fail, GeoLab provides approximate
fallback state centers and selected district centers. Without a network connection
use the existing offline diagram library, or a previously saved map screenshot.
