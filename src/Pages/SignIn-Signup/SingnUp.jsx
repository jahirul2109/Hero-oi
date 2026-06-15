import React from 'react'
import { NavLink } from 'react-router'

const SingnUp = () => {
    return (
        <div className="card bg-base-100 mx-auto my-10 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
                <form >
                    <fieldset className="fieldset">
                        <label className="label">Name</label>
                        <input type="text" className="input" name='userName' placeholder="Enter Your name" />
                        <label className="label">Photo Url</label>
                        <input type="text" className="input" name='url' placeholder="Enter URL" />
                        <label className="label">Email</label>
                        <input type="email" className="input" name='email' placeholder="Email" />
                        <label className="label">Password</label>
                        <input type="password" className="input" name='pass' placeholder="Password" />
                        <button className="btn btn-neutral mt-4">Sign Up</button>
                    </fieldset>
                    <h1>You have Already An Account? <NavLink to='/signIn' className="link link-hover text-blue-500">Sign In</NavLink></h1>
                </form>
            </div>
        </div>
    )
}

export default SingnUp