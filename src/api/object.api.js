import apiService from "./apiService";

export const getObjects = async ()=>{
    const response = await apiService.get('/objects');

    return response.data;
}

export const getObjectById = async (id) =>{
    const response = await apiService.get(`/object/${id}`)

    return response.data;
}

export const createObjects = async (objects)=>{
    const payload = objects.map((object) => ({
        name: object.name,
        type: object.type,
        geometry: object.geometry,
    }));

    const response = await apiService.post('/objects', payload);

    return response.data;
    }

export const deleteObject = async (id) =>{
    await apiService.delete(`/objects/${id}`)
}

