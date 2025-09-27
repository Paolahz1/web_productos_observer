export default class Environment {
    static getEndpointProducts = async () => {
        const env = await fetch('./js/env/env.json');
        const json = await env.json();
        const endpoint = json['products'];
        return `${endpoint.protocol}://${endpoint.domain}/${endpoint.path}/${endpoint.version}/${endpoint.resource}`;
    };
    static getEndpointImage = async (id) => {
        const env = await fetch('./js/env/env.json');
        const json = await env.json();
        const endpoint = json['products/image'];
        return `${endpoint.protocol}://${endpoint.domain}/${endpoint.path}/${endpoint.version}/${endpoint.resource}/${id}`;
    };
    static getEndpointUpdateProduct = async () => {
        const env = await fetch('./js/env/env.json');
        const json = await env.json();
        const endpoint = json['products/update'];
        return `${endpoint.protocol}://${endpoint.domain}/${endpoint.path}/${endpoint.version}/${endpoint.resource}`;
    };
    static getEndpointDeleteProduct = async (id) => {
        const env = await fetch('./js/env/env.json');
        const json = await env.json();
        const endpoint = json['products/delete'];
        return `${endpoint.protocol}://${endpoint.domain}/${endpoint.path}/${endpoint.version}/${endpoint.resource}/${id}`;
    };
    static getEndpointRegisterProduct = async () => {
        const env = await fetch('./js/env/env.json');
        const json = await env.json();
        const endpoint = json['products/register'];
        return `${endpoint.protocol}://${endpoint.domain}/${endpoint.path}/${endpoint.version}/${endpoint.resource}`;
    };
}
