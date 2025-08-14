import React from 'react'
import arrow from '../assets/up-right-arrow.png';

function Gallery() {
    return (
        <>
            <div className='gallery container'>
                <div className="slide slide1">
                    <div className="button">
                        <div className="video-btn">
                            View video
                        </div>
                        <div className="arw-btn">
                            <img src={arrow} alt="" width={'20px'} height={'20px'} />
                        </div>
                    </div>
                    <h2>Improved <br /> Flexibility</h2>
                </div>
                <div className="slide slide2">
                    <div className="button">
                        <div className="video-btn">
                            View video
                        </div>
                        <div className="arw-btn">
                            <img src={arrow} alt="" width={'20px'} height={'20px'} />
                        </div>
                    </div>
                    <h2>Stress Reduction</h2>
                </div>
                <div className="slide slide3">
                    <div className="button">
                        <div className="video-btn">
                            View video
                        </div>
                        <div className="arw-btn">
                            <img src={arrow} alt="" width={'20px'} height={'20px'} />
                        </div>
                    </div>
                    <div className="bottom-content">
                        <h2>Join Us for Yoga <br /> Class Today!</h2>
                        <div className="search-bar">
                            <input placeholder='Your email' type="" />
                            <button>Get started</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Gallery