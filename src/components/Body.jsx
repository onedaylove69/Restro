import React, { useEffect, useState } from 'react'
import RestroCard from './RestroCard'
import Shimmer from './Shimmer'
// import resLists1 from './mockData'

function Body() {
    const [resLists, setReslists] = useState([])
    const [filterRestro, setFilterRestro] = useState([])
    const [searchText, setSearchText] = useState("")


    const fetchData = async () => {
        const response = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
        const data = await response.json()
        setReslists(data.data.cards[4].card.card.gridElements.infoWithStyle.restaurants)
        setFilterRestro(data.data.cards[4].card.card.gridElements.infoWithStyle.restaurants)


    }
    useEffect(() => {
        fetchData()
    }, [])

    if (resLists.length === 0) {
        return <Shimmer />
    }

    return (
        <div className='body'>
            <div className="filter">
                <div className="search">
                    <input type="text" placeholder='Search...' value={searchText} onChange={(e) => setSearchText(e.target.value)} />
                    <button onClick={() => {
                        const filteredRes = resLists.filter(res => res.info.name.toLowerCase().includes(searchText.toLowerCase()))
                        setFilterRestro(filteredRes)
                    }} className='searchBtn'>Search</button>
                </div>
                <button className='filter-btn'
                    onClick={() => {
                        const filtered = resLists.filter((res) => res.info.avgRating > 4.3)
                        setFilterRestro(filtered)
                    }}
                >Top Rated Retaurants</button>
            </div>
            <div className="res-container">
                {filterRestro.map((restuarant) => <RestroCard key={restuarant.info.id} resList={restuarant} />)}



            </div>
        </div>
    )
}

export default Body