import { useNavigate } from 'react-router-dom';

import './LoginPage.css';

import { useState, type FormEvent, type ChangeEvent } from 'react';

import Input from '../input/Input';

import BookmarkLabel from '../bookmark-label/BookmarkLabel';

import { useAuth } from '@/hooks/useAuth';

import { getErrorMessage } from '@/lib/getErrorMessage';



type FormState = {

    fullName: string;

    email: string;

    password: string;

}



type FormErrors = Partial<Record<keyof FormState, string>>;



function CreateAccountPage() {

    const navigate = useNavigate()

    const { register } = useAuth()

    const [form, setForm] = useState({

        fullName: '',

        email: '',

        password: '',

    });

    const [errors, setErrors] = useState<FormErrors>({});

    const [apiError, setApiError] = useState<string | null>(null);

    const [submitting, setSubmitting] = useState(false);



    function handleChange(e: ChangeEvent<HTMLInputElement>) {

        const { name, value } = e.target;



        setForm((prev) => {

            return { ...prev, [name]: value };

        });

    }



    async function handleSubmit(e: FormEvent<HTMLFormElement>) {

        e.preventDefault();



        const newErrors: FormErrors = {};

        if (!form.fullName) newErrors.fullName = "Name is required";

        if (!form.email) newErrors.email = "Email is required";

        if (!form.password) newErrors.password = "Password is required";

        setErrors(newErrors);



        if (Object.keys(newErrors).length !== 0) {

            return;

        }



        setSubmitting(true);

        setApiError(null);



        try {

            await register(form.fullName.trim(), form.email.trim(), form.password);

            navigate('/home');

        } catch (err) {

            setApiError(getErrorMessage(err, 'Registration failed'));

        } finally {

            setSubmitting(false);

        }

    }



    return (

        <div className="layout">

            <div className="card">

                <BookmarkLabel />

                <div className="card-content">

                    <div className="content-header">

                        <p className="title">Create your account</p>

                        <p className="description">Join us and start saving your favorite links — organized, searchable, and always within reach.</p>

                    </div>

                    <form className="form" onSubmit={handleSubmit} noValidate>

                        {apiError && <p className="auth-error">{apiError}</p>}

                        <Input

                            label="Full name *"

                            type="text"

                            name="fullName"

                            value={form.fullName}

                            onChange={handleChange}

                            isError={errors.fullName}

                        />

                        <Input

                            label="Email address *"

                            type="email"

                            name="email"

                            value={form.email}

                            onChange={handleChange}

                            isError={errors.email}

                        />

                        <Input

                            label="Password *"

                            type="password"

                            name="password"

                            value={form.password}

                            onChange={handleChange}

                            isError={errors.password}

                        />

                        <button type="submit" className="log-in" disabled={submitting}>

                            {submitting ? 'Creating account…' : 'Create account'}

                        </button>

                    </form>

                </div>

                <div className="card-footer">

                    <p>

                        Already have an account?<span onClick={() => { navigate('/log-in', { replace: true }) }}> Log in</span>

                    </p>

                </div>

            </div>

        </div>

    )

}



export default CreateAccountPage;

