
import { useState } from 'react'
import Inputbox from './components/input'
import useCurrencyInfo from './hooks/Usecurrencyinfo'

function App() {

  // 1. STATE MANAGEMENT

  // Stores the amount entered by the user.
  const [amount, setamount] = useState(0)

  // Stores the source currency.
  const [from, setfrom] = useState("usd")

  // Stores the target currency.
  const [to, setto] = useState("inr")

  // Stores the converted amount.
  const [convertedamount, setconvertedamount] = useState(0)


  // 2. CUSTOM HOOK

  // Fetches exchange rates whenever the source currency changes.
  const currencyinfo = useCurrencyInfo(from)


  // 3. CURRENCY OPTIONS

  // Extracts currency codes from the API response.
  const options = Object.keys(currencyinfo)


  // 4. SWAP FUNCTION

  // Swaps the source and target currencies and their amounts.
  const swap = () => {
    setfrom(to)
    setto(from)

    setconvertedamount(amount)
    setamount(convertedamount)
  }


  // 5. CONVERSION FUNCTION

  // Formula: Amount × Exchange Rate
  const convert = () => {
    const rate = currencyinfo[to]

    if (rate !== undefined) {
      setconvertedamount(amount * rate)
    }
  }


  // 6. JSX / UI

  return (

    <div
      className="w-full min-h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat bg-center px-4 py-8"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1526304640581-d334cdbbf45e')`
      }}
    >

      <div className="w-full">

        {/* Main currency converter card */}
        <div className="w-full max-w-lg mx-auto
          border border-white/40
          rounded-2xl
          p-6 sm:p-7
          shadow-2xl
          backdrop-blur-md
          bg-white/35
          transition-all duration-300">

          <form
            onSubmit={(e) => {
              // Prevents the browser from refreshing the page.
              e.preventDefault()

              // Runs the conversion function.
              convert()
            }}
          >

            {/* FROM CURRENCY INPUT */}

            <div className="w-full mb-2">

              <Inputbox
                label="From"
                amount={amount}
                currencyOptions={options}

                // Updates the source currency.
                onCurrencyChange={(currency) => setfrom(currency)}

                selectCurrency={from}

                // Updates the entered amount.
                onAmountChange={(amount) => setamount(amount)}
              />

            </div>


            {/* SWAP BUTTON */}

            <div className="relative w-full h-1">

              <button
                type="button"
                onClick={swap}
                className="
                  absolute left-1/2
                  -translate-x-1/2
                  -translate-y-1/2
                  z-10
                  border-2 border-white
                  rounded-lg
                  bg-blue-600
                  text-white
                  px-4 py-1.5
                  font-medium
                  shadow-lg
                  hover:bg-blue-700
                  hover:scale-105
                  active:scale-95
                  transition-all duration-200
                "
              >
                Swap
              </button>

            </div>


            {/* TO CURRENCY INPUT */}

            <div className="w-full mt-2 mb-5">

              <Inputbox
                label="To"
                amount={convertedamount}
                currencyOptions={options}

                // Updates the target currency.
                onCurrencyChange={(currency) => setto(currency)}

                selectCurrency={to}

                // User cannot manually edit the converted amount.
                amountDisable={true}
              />

            </div>


            {/* CONVERT BUTTON */}

            <button
              type="submit"
              className="
                w-full
                bg-blue-600
                text-white
                px-4 py-3.5
                rounded-xl
                font-semibold
                text-base
                shadow-lg
                hover:bg-blue-700
                hover:shadow-xl
                hover:-translate-y-0.5
                active:scale-[0.98]
                transition-all duration-200
              "
            >

              Convert {from.toUpperCase()} to {to.toUpperCase()}

            </button>

          </form>

        </div>

      </div>

    </div>
  )
}

export default App
