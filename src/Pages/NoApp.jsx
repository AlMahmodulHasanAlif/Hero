import React from 'react';
import noApp from "../assets/App-Error.png"
const NoApp = () => {
    return (
        <div className='py-10 bg-gray-100 max-w-1440 flex justify-center'>
            <img src={noApp} alt="" />
        </div>
    );
};

export default NoApp;