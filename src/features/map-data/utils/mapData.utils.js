
export function polygonsToTabledRows(polygons){
    return polygons.flatMap((polygon,polygonIndex) => {
        const coordinates = polygon.geometry.coordinates[0];

        return coordinates.slice(0, -1).map(([lon, lat], pointIndex) => ({
            id: `${polygonIndex}-${pointIndex}`,
            entuityId: polygon.id,
            type: 'polygon',
            name: `Polygon ${polygonIndex + 1} - Point ${pointIndex + 1}`,
            lat,
            lon,
        }));
    })
}