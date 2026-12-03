const OBJECT_NAMES = {
    marker: 'Marker',
    jeep: 'Jeep',
    people: 'Group of People',
    camp: 'Military Camp',
    };

export const polygonsToTabledRows = (polygons) => {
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

export const objectsToTabledRows = (objects) => {
    return objects.map((object) => {
        const [lon, lat] = object.geometry.coordinates;

        return {
            id: `object-${object.id}`,
            entuityId: object.id,
            type: 'object',
            name: OBJECT_NAMES[object.type] ?? object.name,
            lat,
            lon,
        }
    });
}