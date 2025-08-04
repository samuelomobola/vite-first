import myImage from '../assets/coinn.jpeg';
import myImage2 from '../assets/coin.png';

export default function Hero() {
    return (
        <>
            <section className="flex flex-col md:flex-row justify-between items-center px-40 py-8">  
                <div className="max-w-xl">
                    <p className='text-blue-600 font-medium mb-2'> Jumpstart Your Crypto Portfolio</p>
                    <h1 className='text-5xl font-bold mb-4'>Jumpstart Your Crypto Portfolio</h1>
                    <p className='text-gray-700 mb-6'>Coinbase is the easiest place to buy and sell cryptocurrency. Sign up & get started today</p>
                </div>

                <div className='flex gap-3 items-center '>
                    <input type="email" placeholder="Email Address" className='border border-gray-300 px-4 py-2 rounded w-64' />
                    <button className='bg-blue-600 text-white text-sm px-4 py-2 rounded'>Get Started</button>
                    <a href="#terms" className='text-blue-600 hover:underline   '>Terms Apply</a>
                </div>

                <img src={myImage} alt="Coinbase-mobile" className="w-[300px] md:mt-0 md:w-[400]" />
            </section>

            <div className='hidden md:block'>
                <img src={myImage2} alt="Coinbase-desktop" className="flex justify-center w-[600px] h-20px" />
            </div>
        </>
    );
}


