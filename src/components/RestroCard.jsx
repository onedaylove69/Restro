import React from 'react'

function RestroCard({ resList }) {
    const { name, cuisines, avgRating, sla } = resList?.info || {};
    return (
        <div className='restro-card'>
            <img className='restro-card-image' src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" + resList.info.cloudinaryImageId} alt="restro card" />
            <h3>{name}</h3>
            <h4>{cuisines.join(" , ")}</h4>
            <h4>{avgRating}</h4>
            <h4>{sla.deliveryTime} minutes </h4>
        </div>
    )
}

export default RestroCard