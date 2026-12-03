import apiService from './apiService'


export const getPolygons = async () =>{
    const response = await apiService.get('/polygons')

    return response.data;
}

export const getPolygonById = async (id)=>{
    const response = await apiService.get(`/polygons/${id}`);

    return response.data;
}

export const createPolygon = async (polygon) =>{

    const payload = {
        name: polygon.name,
        geometry: polygon.geometry,
    }

    const resposne = await apiService.post('/polygons', payload)

    return resposne.data;
}

export const deletePolygon = async (id) =>{

    await apiService.delete(`/polygons/${id}`)
    
}

export const deleteAllPolygons = async ()=>{
    const response = await apiService.delete('/polygons');

    return response.data;
}