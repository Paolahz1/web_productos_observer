import Client from "./client/Client"
import Server from "./express/Server"
import Products from "./product/Products"

const productView = Products.createView()

const clientView = Client.createView()

const server = new Server(clientView , productView)
server.start()