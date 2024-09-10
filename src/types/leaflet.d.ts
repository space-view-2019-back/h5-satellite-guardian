import 'leaflet'

declare module 'leaflet' {
  namespace tileLayer {
    function bing(options: any): TileLayer
  }

  interface ShapefileOptions extends L.GeoJSONOptions {
    importUrl?: string
    isArrayBuffer?: boolean
  }

  interface WorkerInterface {
    data: (file: any, transfer?: any[]) => Promise<any>
    close: () => void
  }

  class Shapefile extends L.GeoJSON {
    options: ShapefileOptions
    worker?: WorkerInterface

    constructor(file: any, options?: ShapefileOptions)

    addFileData(file: any): this | L.GeoJSON
  }

  function shapefile(a: any, b?: ShapefileOptions, c?: any): Shapefile

  class KML extends L.FeatureGroup {
    _kml: string | Document
    _layers: { [id: number]: L.Layer }
    _kmlOptions: any
    latLngs: L.LatLng[]

    constructor(kml: string | Document, kmlOptions?: any)

    addKML(xml: Document, kmlOptions?: any): void

    static parseKML(xml: Document, kmlOptions?: any): L.Layer[]
    static parseStyles(xml: Document, kmlOptions?: any): any
    static parseStyle(xml: Element, kmlOptions?: any): any
    static parseStyleMap(xml: Document, existingStyles: any): void
    static parseFolder(xml: Element, style: any): L.Layer | undefined
    static parsePlacemark(
      place: Element,
      xml: Document,
      style: any,
      options?: any
    ): L.Layer | undefined
    static addPlacePopup(place: Element, layer: L.Layer): void
    static parseCoords(xml: Element): L.LatLng[]
    static parseLineString(
      line: Element,
      xml: Document,
      options: any
    ): L.Polyline | undefined
    static parseTrack(
      line: Element,
      xml: Document,
      options: any
    ): L.Polyline | undefined
    static parsePoint(
      line: Element,
      xml: Document,
      options: any
    ): L.Marker | undefined
    static parsePolygon(
      line: Element,
      xml: Document,
      options: any
    ): L.Polygon | L.MultiPolygon | undefined
    static getLatLngs(xml: Document): L.LatLng[]
    static parseGroundOverlay(xml: Element): L.ImageOverlay | undefined
  }

  class MarkersCanvas extends L.Layer {
    constructor(options?: any)
    addTo(map: L.Map): this
    addMarker(marker: L.Marker): void
    addMarkers(markers: L.Marker[]): void
    removeMarker(marker: L.Marker): void
    removeMarkers(markers: L.Marker[]): void
  }

  class LabelTextCollision extends L.Canvas {
    constructor(options: { collisionFlg?: boolean })
  }

  function markerPlayer(
    a: {
      latlng: number[]
    }[],
    b?: number[],
    c?: any
  ): any
}
