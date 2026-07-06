import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment, reset } from '../../redux/counterSlice/counterSlice'
import { MdAdd } from "react-icons/md";
import { FiMinus } from "react-icons/fi";
import { GrPowerReset } from "react-icons/gr";
import './counter.css'

export function Counter() {
    const count = useSelector((state) => state.counter.value)
    const dispatch = useDispatch()

    return (
        <>
            <h1 className="counter-title">Counter App using React Redux Toolkit</h1>
            <div className="content">
                <div className="container">
                    <div className="display">
                        <div className="counterdisplay">
                            {count}
                        </div>
                    </div>
                    <div className="btn">
                        <button onClick={() => dispatch(increment())} aria-label="increment">
                            <MdAdd />
                        </button>
                        <button onClick={() => dispatch(decrement())} disabled={count === 0} aria-label="decrement">
                            <FiMinus />
                        </button>
                        <button onClick={() => dispatch(reset())} aria-label="reset">
                            <GrPowerReset />
                        </button>
                    </div>
                    <div className="footer">
                        © Made by Usama
                    </div>
                </div>
            </div>
        </>
    )
}