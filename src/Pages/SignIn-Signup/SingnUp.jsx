import React, { use, useContext } from 'react'
import { NavLink, useLocation, useNavigate, useNavigation } from 'react-router'
import { AuthContext } from '../../Auth/AuthContext/AuthContext'
import { updateProfile } from 'firebase/auth';

const SingnUp = () => {
    const location = useLocation()
    const navigate = useNavigate();
    const from = location.state || "/"
    console.log(location)
    const { signUp, loading, setLoading } = use(AuthContext);
    const handelSingup = (event) => {
        event.preventDefault();
        const email = event.target.email.value;
        const name = event.target.userName.value;
        const photo = event.target.url.value;
        const pass = event.target.pass.value;
        setLoading(true)
        signUp(email, pass)
            .then(result => {
                updateProfile(result.user, {
                    displayName: name,
                    photoURL: photo,
                })
                    .then(() => console.log('Update successully'))
                    .catch(err => console.log(err))
                console.log(result, from)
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
                <form onSubmit={handelSingup} >
                    <fieldset className="fieldset">
                        <label className="label">Name</label>
                        <input type="text" className="input" name='userName' placeholder="Enter Your name" />
                        <label className="label">Photo Url</label>
                        <input type="text" className="input" name='url' placeholder="Enter URL" />
                        <label className="label">Email</label>
                        <input type="email" className="input" name='email' placeholder="Email" />
                        <label className="label">Password</label>
                        <input type="password" className="input" name='pass' placeholder="Password" />
                        <button className="btn btn-neutral mt-4" disabled={loading} >{loading ? "Creating Account" : "Sign UP"}</button>
                    </fieldset>
                    <h1>You have Already An Account? <NavLink to='/signIn' className="link link-hover text-blue-500">Sign In</NavLink></h1>
                </form>
            </div>
        </div>
    )
}

export default SingnUp