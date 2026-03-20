import axios from "axios";
import $ from "jquery";


export default async function getDta(URL, methode = 'get', data = null) {
    let response;
    let configuration = {
        method: methode,
        url: URL,
        headers: {
            'Access-Control-Request-Headers': 'application/json',
           // 'Authorization': `Bearer ${Token}`,
        },
        data: data
    };
    try {
        response = await axios.request(configuration);
    } catch (error) {
        console.error(error.message);
    }
    
    return response
}



