import { supabase } from '@/lib/supabase';
import { useActionState, useState } from 'react';
import * as yup from 'yup';
import { Spinner } from '../common/Spinner';

const loginSchema = yup.object({
    email: yup.string().email('Invalid Email').required('Email is required'),
    password: yup.string().min(6, 'Min length of 6').required('Password is required')
});

const registerSchema = loginSchema.shape({
    password: yup.string()
        .min(6, 'Mínimo 6 caracteres')
        .matches(/[A-Z]/, 'Debe tener al menos una mayúscula')
        .matches(/[0-9]/, 'Debe tener al menos un número')
        .required('La contraseña es requerida')
})

type AuthState = {
    error: string | null
    fieldErrors: Record<string, string> | null
    success: string | null
}

export const AuthForm = () => {

    const [isLogin, setIsLogin] = useState<boolean>(true);

    const [state, formAction, isPending] = useActionState(
        async (_prev: AuthState, formData: FormData): Promise<AuthState> => {

            const data = {
                email: formData.get('email') as string,
                password: formData.get('password') as string,
            }

            try {
                const schema = isLogin ? loginSchema : registerSchema;
                await schema.validate(data, { abortEarly: false })
            } catch (err) {
                if (err instanceof yup.ValidationError) {
                    const fieldErrors = err.inner.reduce((acc, e) => ({
                        ...acc,
                        [e.path!]: e.message
                    }), {} as Record<string, string>);

                    return { error: null, fieldErrors, success: null }
                }
            }

            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({ email: data.email, password: data.password });

                if (error) return { error: 'Invalid credentials', fieldErrors: null, success: null }
            } else {
                const { error } = await supabase.auth.signUp({ ...data, phone: '923923538' });
                
                if (error) return { error: error.message, fieldErrors: null, success: null }

                return { error: null, fieldErrors: null, success: 'Account created successfully' };
            }

            return { error: null, fieldErrors: null, success: null };

        },
        { error: null, fieldErrors: null, success: null }
    )

    return (
        <div className='min-h-screen bg-gray-950 flex items-center justify-center px-4'>
            <div className='w-full max-w-md bg-gray-800 border border-gray-700 rounded-2xl p-8 flex flex-col gap-6'>

                <div className='text-center'>
                    <h1 className='text-3xl font-bold text-indigo-400'>Todo App</h1>
                    <p className='text-gray-400 text-sm mt-1'>
                        {isLogin ? 'Signin to continue' : 'create your account for free'}
                    </p>
                </div>

                <form action={formAction} className='flex flex-col gap-1'>

                    <input
                        name='email'
                        type='email'
                        placeholder='Email'
                        disabled={isPending}
                        className='bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 mb-1 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition disabled:opacity-50'
                    />

                    {state.fieldErrors?.email && (
                        <p className='text-red-400 text-xs pl-1 mb-2'>{state.fieldErrors.email}</p>
                    )}

                    <input
                        type="password"
                        name='password'
                        placeholder='Password'
                        disabled={isPending}
                        className='bg-gray-900 border border-gray-700 rounded-lg px-4 py-3 mb-1 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition disabled:opacity-50'
                    />

                    {state.fieldErrors?.password && (
                        <p className='text-red-400 text-xs pl-1 mb-2'>{state.fieldErrors.password}</p>
                    )}

                    {
                        !isLogin && (
                            <ul className='text-gray-500 text-xs pl-1 mb-2 flex flex-col gap-1'>
                                <li>* Min 6 characters</li>
                                <li>* At less one uppercase</li>
                                <li>* At less one number</li>
                            </ul>
                        )
                    }

                    <button
                        type='submit'
                        disabled={isPending}
                        className='bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50
                       text-white font-semibold py-3 rounded-lg transition mt-2 flex justify-center items-center'
                    >
                        {isPending ? (<Spinner />) : isLogin ? 'SignIn' : 'SignUp'}
                    </button>

                </form>

                {state.error && (
                    <p className="text-red-400 text-sm text-center">{state.error}</p>
                )}
                {state.success && (
                    <p className="text-green-400 text-sm text-center">{state.success}</p>
                )}

                <p className="text-gray-500 text-sm text-center">
                    {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}{' '}
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-indigo-400 hover:text-indigo-300 transition font-medium"
                    >
                        {isLogin ? 'SignUp' : 'SignIn'}
                    </button>
                </p>

            </div>

        </div>
    )
}
