import React from 'react'

import float1 from '../assets/float1.jpg';
import float2 from '../assets/float2.jpg';
import float3 from '../assets/float3.jpg';
import float4 from '../assets/float4.jpg';
import float5 from '../assets/float5.jpg';
import float6 from '../assets/float6.jpg';
import float7 from '../assets/slide1.jpg';

const customers = [
    { img: float1, left: '10%', top: '20%' },
    { img: float2, left: '15%', top: '60%' },
    { img: float3, left: '30%', top: '15%' },
    { img: float4, left: '50%', top: '70%' },
    { img: float5, left: '70%', top: '25%' },
    { img: float6, left: '85%', top: '60%' },
    { img: float7, left: '90%', top: '60%' }
];

function FloatCustomer() {
    return (
        <div className='main-float'>
            <div className="ribbon-container">

                <div className="testi">
                    <button className='btn-testi'>Testimonial</button>
                    <h1 className='testi-head'>Student <br /> Testimonials</h1>
                    <p>See now our members have reduced stress and enhanced well- <br />being with our support and guidance</p>
                </div>
                <svg viewBox="0 0 1600 400" className="ribbon-svg" preserveAspectRatio="none">

                    <path
                        id="wave1"
                        d="M 0 200 
                       C 300 50, 900 350, 1600 200"
                        fill="transparent"
                    />
                    <path
                        d="M 0 170 
                       C 300 20, 900 320, 1600 170  
                       L 1600 230
                       C 900 380, 300 80, 0 230 Z"
                        className="ribbon-background"
                    />

                    <text className="ribbon-text">
                        <textPath href="#wave1" startOffset="0%">
                            Discover how our students have transformed their lives through our classes. Read their stories! students have transformed.their lives through our classes their stories!
                        </textPath>
                    </text>
                </svg>


                {customers.map((c, i) => (
                    <img
                        key={i}
                        src={c.img}
                        alt="Customer"
                        className={`floating-img floating-pos-${i + 1}`}
                    />
                ))}
            </div>
        </div>


    )
}

export default FloatCustomer