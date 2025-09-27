import { Request, Response } from 'express'
import path from 'path'

export default class ClientController {
  public index = (_req: Request, res: Response): void => {
    
    console.log(path.resolve(__dirname, '../public/indwex.html'))
    res.status(200).sendFile(

      path.resolve(__dirname, '../public/index.html')

    )
  }

}