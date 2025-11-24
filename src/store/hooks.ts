import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux'
import type { RootState, AppDispatch } from '.'

/**
 * Hook dispatch tipado
 */
export const useAppDispatch = () => useDispatch<AppDispatch>()

/**
 * Hook selector tipado
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector