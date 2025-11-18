import logo from '../assets/logo.png'
function Header() {
    return (
        <div>

            <nav className="px-10  py-4 w-full flex justify-between items-center capitalize">
                <div className='flex  items-center space-x-6 '>
                    <h1 class="text-4xl font-bold text-black  font-thin font-display">WIX</h1>

                    <div className="flex items-center space-x-8 text-black">
                        <a href="#" className='hover:text-blue-700 '>product</a>
                        <a href="#" className='hover:text-blue-700'>solutions</a>
                        <a href="#" className='hover:text-blue-700'>resources</a>
                        <div className="w-px h-5 bg-neutral-950">   </div>
                        <a href="#" className='hover:text-blue-700'>wix studio</a>
                        <a href="#" className='hover:text-blue-700'>enterprise</a>
                    </div>
                </div>
                <div className="flex items-center space-x-3 text-black">
                    <img src={logo} alt='logo' className='h-8 w-8 object-contain' />
                    <div className="w-px h-5 bg-neutral-950">   </div>


                    <a href="#" className="px-4 py-2 underline hover:text-blue-700">log-in</a>
                </div>
            </nav>
            <p className='border-b border-black'></p>
        </div>
    )
}
export default Header