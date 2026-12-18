import { Button } from '@hiroaki222/design-system'
import { useEffect, useState } from 'react'
import { useContent } from './LangContext'

const RESULT_MS = 1600
const canHover = () => matchMedia('(hover: hover)').matches

/** The address is put together in the browser, so that it is not in the HTML for harvesters. */
export function EmailButton() {
  const { copy, profile: { contact: { emailUser, emailDomain } } } = useContent()
  const [shown, setShown] = useState<'label' | 'address' | 'result'>('label')
  // Both keep their text while hidden, so that it can still be seen fading out.
  const [address, setAddress] = useState('')
  const [result, setResult] = useState('')

  useEffect(() => {
    if (shown !== 'result') return
    const timer = setTimeout(() => setShown('address'), RESULT_MS)
    return () => clearTimeout(timer)
  }, [shown])

  const fullAddress = () => `${emailUser}@${emailDomain}`
  const reveal = () => {
    setAddress(fullAddress())
    setShown((current) => (current === 'result' ? current : 'address'))
  }
  const hide = () => setShown(canHover() ? 'label' : 'address')

  // Without hover nothing would show the address before it is copied.
  useEffect(() => {
    if (!canHover()) reveal()
  }, [])

  const copyAddress = async () => {
    reveal()
    const isCopied = await navigator.clipboard.writeText(fullAddress()).then(() => true, () => false)
    setResult(isCopied ? copy.copied : copy.copyFailed)
    setShown('result')
  }

  return (
    <span className="email" onPointerEnter={reveal} onPointerLeave={hide} onFocus={reveal} onBlur={hide}>
      <Button onClick={copyAddress}>
        <span className="labels">
          <span aria-hidden={shown !== 'label'}>{copy.email}</span>
          <span aria-hidden={shown !== 'address'}>{address}</span>
          <span aria-hidden={shown !== 'result'} role="status">{result}</span>
        </span>
      </Button>
    </span>
  )
}
