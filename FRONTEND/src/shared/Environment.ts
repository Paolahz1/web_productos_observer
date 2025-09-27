import EndPoint from './EndPoint'

export default class Environment {

  public static readonly getEndpointProducts = async (): Promise<string> => {
    const env = await fetch('./js/env/env.json')
    const json = await env.json()
    const endpoint = json['products'] as EndPoint
    return `${endpoint.protocol}://${endpoint.domain}/${endpoint.path}/${endpoint.version}/${endpoint.resource}`
  }

  public static readonly getEndpointImage = async (id:string): Promise<string> => {
    const env = await fetch('./js/env/env.json')
    const json = await env.json()
    const endpoint = json['products/image'] as EndPoint
    return `${endpoint.protocol}://${endpoint.domain}/${endpoint.path}/${endpoint.version}/${endpoint.resource}/${id}`
  }

  public static readonly getEndpointUpdateProduct= async (): Promise<string> => {
    const env = await fetch('./js/env/env.json')
    const json = await env.json()
    const endpoint = json['products/update'] as EndPoint
    return `${endpoint.protocol}://${endpoint.domain}/${endpoint.path}/${endpoint.version}/${endpoint.resource}`
  }

  public static readonly getEndpointDeleteProduct= async (id:string): Promise<string> => {
    const env = await fetch('./js/env/env.json')
    const json = await env.json()
    const endpoint = json['products/delete'] as EndPoint
    return `${endpoint.protocol}://${endpoint.domain}/${endpoint.path}/${endpoint.version}/${endpoint.resource}/${id}`
  }

  public static readonly getEndpointRegisterProduct= async (): Promise<string> => {
    const env = await fetch('./js/env/env.json')
    const json = await env.json()
    const endpoint = json['products/register'] as EndPoint
    return `${endpoint.protocol}://${endpoint.domain}/${endpoint.path}/${endpoint.version}/${endpoint.resource}`
  }

  // public static readonly getEndpointNextProduct= async (): Promise<string> => {
  //   const env = await fetch('./js/env/env.json')
  //   const json = await env.json()
  //   const endpoint = json['products/next'] as EndPoint
  //   return `${endpoint.protocol}://${endpoint.domain}/${endpoint.path}/${endpoint.version}/${endpoint.resource}`
  // }

  // public static readonly getEndpointPrevProduct= async (): Promise<string> => {
  //   const env = await fetch('./js/env/env.json')
  //   const json = await env.json()
  //   const endpoint = json['products/prev'] as EndPoint
  //   return `${endpoint.protocol}://${endpoint.domain}/${endpoint.path}/${endpoint.version}/${endpoint.resource}`
  // }

}
