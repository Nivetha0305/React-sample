function Navigation() {
    return (
        <div>
            <nav className="px-10 pt-4 pb-2 flex justify-between items-center w-full">
                <div className="flex items-center space-x-3">
                    <h1 className="text-2xl text-black font-display1 font-bold ">eCommerce</h1></div>
               
                <div>
                    <div className="flex items-center space-x-8 text-black capitalize">
                        <a href="#" className="hover:text-blue-600" >start</a>
                        <a href="#" className="hover:text-blue-600">sell</a>
                        <a href="#" className="hover:text-blue-600" >manage</a>
                        <a href="#" className="hover:text-blue-600">learn</a>
                        <a href="#" className="hover:text-blue-600">pricing</a>
                  
                        <button className="bg-blue-500 text-white  rounded-[50px] px-3 py-2 border border-transparent hover:bg-white hover:text-blue-500 hover:border-solid hover:border-black " >create your store</button>
                    </div>

                    </div>
            </nav>
          
        </div>
    )
}
export default Navigation