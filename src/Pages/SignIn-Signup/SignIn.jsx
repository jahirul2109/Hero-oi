import React, { useContext } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router'
import { AuthContext } from '../../Auth/AuthContext/AuthContext'

const SignIn = () => {
    const { signIn, loading, setLoading , userSingInWithGoogle } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const from = location.state || '/'
    const hanndelWithGoogle = ()=> {
        userSingInWithGoogle ()
        .then(result => {
            console.log(result.user);
            navigate(from)
        })
        .catch(err=> {
            console.log(err)
        })
    }
    const handelSingIn = (event) => {
        event.preventDefault()
        const email = event.target.email.value;
        const pass = event.target.pass.value;
        setLoading(true)
        signIn(email, pass)
            .then(result => {
                console.log(result.user);
                event.target.reset()
                navigate(from)
            })
            .catch(err => console.log(err))
            .finally(() => {
                setLoading(false)
            })
    }
    return (

        <div className="card bg-base-100 mx-auto my-10 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body">
                <form onSubmit={handelSingIn} >
                    <fieldset className="fieldset">
                        <label className="label">Email</label>
                        <input type="email" className="input" name='email' placeholder="Email" />
                        <label className="label">Password</label>
                        <input type="password" className="input" name='pass' placeholder="Password" />
                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button className="btn btn-neutral mt-4" disabled = {loading}>{loading ? "verify user" : "Sign In"}</button>
                        <button className="btn btn-neutral mt-4" onClick={hanndelWithGoogle} disabled = {loading}>{loading ? "verify user" : "Sign In With Google"}</button>
                    </fieldset>
                    <h1>You didn't have Account ? <NavLink to='/signUp' className='text-blue-500 hover:underline'>Sign Up</NavLink></h1>
                </form>
            </div>
        </div>
    )
}

export default SignIn