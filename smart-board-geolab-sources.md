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
district interior point and state polygon. The optional Aravalli path and catalog camera destinations are approximate teaching guides; see the sourced mountain polygons below. The 3D
surface uses digital elevation, not a photorealistic mesh / street-view panorama.
The 360° action rotates around a map center, and a larger relief multiplier is a
teaching exaggeration. Elevation profiles use currently available DEM tiles.
Search is a curated local catalog plus downloaded boundary names, not arbitrary
address geocoding. If boundary downloads fail, GeoLab provides approximate
fallback state centers and selected district centers. Without a network connection
use the existing offline diagram library, or a previously saved map screenshot.

## GeoLab 2 — actual mountain footprints and detailed satellite terrain

- **Mountain polygons:** Snethlage, M.A. et al. (2022), *GMBA Mountain Inventory v2*, GMBA–EarthEnv, [dataset DOI](https://doi.org/10.48601/earthenv-t9k2-1407), [method and publication](https://doi.org/10.1038/s41597-022-01256-y), [CC BY 4.0 license](https://github.com/GMBA-biodiversity/Inventory/blob/main/LICENSE). The app bundles a selected, generalized extract of the public data: [source mirror](https://www.arcgis.com/home/item.html?id=d3d4647c48ba4b73927bfe7bf4f9ffd3), which identifies the GMBA dataset. The source geometry was queried as GeoJSON in EPSG:4326, generalized to 0.003° and coordinates rounded to five decimals; no bounding rectangles were created. It includes Aravalli Range, southern and northern Aravalli, Himalaya, Western/Eastern Ghats, Satpura, Vindhya and Nallamala. These are **research mountain-footprint polygons**, not legal, geological or regulatory demarcations. In particular, the GMBA Aravalli footprint may exclude lower ridges extending toward Delhi. The app never constructs a made-up mountain boundary for an unlisted place.
- **High-detail imagery:** NASA EOSDIS GIBS, [Landsat WELD](https://nasa-gibs.github.io/gibs-api-docs/) global annual true-color composite labelled 2000-12-01, and Harmonized Landsat Sentinel-2 (HLS S30), dated 30 m surface reflectance scenes. The annual Landsat product provides a historical composite beneath the HLS layer, not present-day photography. HLS coverage varies by day and cloud conditions; historical Landsat or underlying DEM fills gaps. NASA MODIS daily imagery remains optional for broader regional views. NASA WMTS advertises the Landsat WELD and HLS layers at GoogleMapsCompatible Level12. No imagery is fetched from ArcGIS in the running app; the mirror was used only to obtain the CC BY mountain geometry.
- **Contours:** [maplibre-contour 0.1.0](https://github.com/onthegomap/maplibre-contour), BSD 3-Clause. It computes contour lines from the public Mapzen Terrarium DEM in a worker. Contour intervals are 250/1000 m, 100/500 m, 50/250 m, 25/100 m, and 10/50 m at successively closer zooms. They describe the DEM's sampled elevation, not surveyed contours.
- **Terrain:** MapLibre's DEM colour relief and hillshade are combined with actual geographic polygons and historical/dated NASA imagery. A free-data physical style is available if the street style cannot load. 360° rotation uses the genuine elevation surface; it is not a photogrammetric mesh. Relief exaggeration is explicitly adjustable.
- **On-board interactivity:** Insert live map moves the active renderer into the board object's bounds. One WebGL map is active at a time. Select a saved map and tap the map icon (or double-click it) to interact in place. “Write / close” releases the live renderer and retains camera/contour settings and the latest available printable preview. Preview images are not the live map; they are used for export, offline access, and writing. A 2D isolated region preview is clipped to its original polygon rings with transparent exterior and a source-credit footer.

Service endpoint checks in development: CORS requests to OpenFreeMap, Mapzen DEM, geoBoundaries ADM1/ADM2, MapLibre/contour libraries, and NASA GIBS WELD/MODIS/HLS returned HTTP 200. A Mount Abu Landsat tile was decoded and confirmed to contain image pixels. An HLS scene returned transparent pixels on one date and actual pixel data on another, hence the explicitly labelled historical fallback. Interactive WebGL still requires a compatible browser and network.

### Dedicated 3D terrain viewer
The new renderer is independent of MapLibre terrain setup and renders a sampled digital elevation mesh (97 × 97 vertices, perspective camera, hardware depth-tested WebGL or software Canvas 2D fallback). It fetches four real Mapzen Terrarium DEM tiles, sampling the encoded metres `R × 256 + G + B / 256 − 32768`. Four NASA GIBS Landsat WELD 2000 true-colour image patches are draped on the mesh. If the satellite layer fails, the renderer explicitly identifies the elevation-colour view; missing elevation tiles never generate fake mountains. The extent is a local DEM window, not a legal or geomorphological outline. Map view retains GMBA outlines and 2D contours.
A locally bundled sample around Mount Abu (24.65°N, 72.78°E) uses Mapzen Terrarium z13 tiles and the corresponding historical NASA GIBS Landsat z12 parent tiles. The verified sample contains actual measured DEM values of 310–1689 m and a JPEG texture. It is a representative local section of the Aravalli range, not a whole-range high-resolution model, recent aerial imagery, or street-level photogrammetry. See the source labels above. Other selected locations use free public tiles and require a connection.
