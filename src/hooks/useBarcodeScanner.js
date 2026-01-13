import { useState, useEffect, useCallback, useRef } from 'react'

/**
 * 바코드/QR 스캐너 훅
 * 
 * USB 바코드 스캐너는 키보드처럼 동작합니다:
 * 1. 스캔한 문자를 빠르게 키보드 입력으로 전송
 * 2. 끝에 Enter 키 전송
 * 
 * 이 훅은 빠른 연속 입력을 감지하여 바코드 스캔으로 인식합니다.
 * 
 * @param {function} onScan - 스캔 완료 시 호출 (scannedValue: string)
 * @param {object} options - 옵션
 * @param {number} options.minLength - 최소 바코드 길이 (기본: 5)
 * @param {number} options.maxDelay - 키 입력 사이 최대 시간 ms (기본: 50)
 * @param {boolean} options.enabled - 활성화 여부 (기본: true)
 */
export function useBarcodeScanner(onScan, options = {}) {
    const {
        minLength = 5,
        maxDelay = 50,
        enabled = true
    } = options

    const bufferRef = useRef('')
    const lastKeyTimeRef = useRef(0)
    const timeoutRef = useRef(null)

    const resetBuffer = useCallback(() => {
        bufferRef.current = ''
    }, [])

    const handleKeyDown = useCallback((e) => {
        if (!enabled) return

        const now = Date.now()
        const timeSinceLastKey = now - lastKeyTimeRef.current
        lastKeyTimeRef.current = now

        // 이전 타이머 클리어
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current)
        }

        // 너무 오래 걸리면 새 스캔으로 간주
        if (timeSinceLastKey > maxDelay) {
            resetBuffer()
        }

        // Enter 키 = 스캔 완료
        if (e.key === 'Enter') {
            e.preventDefault()

            const scannedValue = bufferRef.current.trim()

            if (scannedValue.length >= minLength) {
                console.log('[바코드 스캐너] 스캔 완료:', scannedValue)
                onScan(scannedValue)
            }

            resetBuffer()
            return
        }

        // 일반 문자 추가 (숫자, 영문, 특수문자)
        if (e.key.length === 1) {
            bufferRef.current += e.key
        }

        // 일정 시간 후 버퍼 리셋 (스캔이 중단된 경우)
        timeoutRef.current = setTimeout(() => {
            resetBuffer()
        }, 200)

    }, [enabled, maxDelay, minLength, onScan, resetBuffer])

    useEffect(() => {
        if (!enabled) return

        window.addEventListener('keydown', handleKeyDown)
        console.log('[바코드 스캐너] 리스너 활성화됨')

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current)
            }
            console.log('[바코드 스캐너] 리스너 비활성화됨')
        }
    }, [handleKeyDown, enabled])

    return { resetBuffer }
}

/**
 * 바코드 스캐너 테스트용 시뮬레이터
 * 개발 환경에서 바코드 스캔을 시뮬레이션합니다.
 */
export function simulateBarcodeScan(value) {
    // 각 문자를 빠르게 키보드 이벤트로 전송
    const chars = value.split('')

    chars.forEach((char, index) => {
        setTimeout(() => {
            window.dispatchEvent(new KeyboardEvent('keydown', { key: char }))
        }, index * 10) // 10ms 간격으로 전송
    })

    // 마지막에 Enter 전송
    setTimeout(() => {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }))
    }, chars.length * 10 + 10)
}
