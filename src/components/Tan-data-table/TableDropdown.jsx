import React, { useState, useRef, useEffect } from 'react'
import { Eye, Edit, Trash2, Flag, MoreHorizontal } from 'lucide-react'
import repostIcon from '@/assets/svgs/repeat.svg'
import deleteIcon from '@/assets/svgs/delete.svg'
import EditIcon from '@/assets/svgs/edit.svg'
import ApprovedIcon from '@/assets/svgs/approved-icon.svg'
import rejectedIcon from '@/assets/svgs/rejected-icon.svg'
import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import UseDynamicNamespace from '../UseDynamicNamespace'
import i18n from '@/utils/i18n'

const DropdownActions = ({
  rowData,
  showView = false,
  showEdit = false,
  showDelete = false,
  showReport = false,
  showApproved = false,
  showActive = false,
  showBlock = false,
  showRejected = false,
  onView,
  onEdit,
  onDelete,
  onReport,
  onActive = () => {},
  onBlocked = () => {},
  onApproved = () => {},
  onRejected = () => {},
  showRepost = false,
  onRepost = () => {},
}) => {
  const [open, setOpen] = useState(false)
  const triggerRef = useRef(null)
  const [position, setPosition] = useState({ top: 0, left: 0 })
  const ns = UseDynamicNamespace()
  const { t } = useTranslation([ns, 'static'])
  const dropdownRef = useRef(null)

  const currentLang = i18n.language

  const actions = []

  if (showView) {
    actions.push({
      key: 'view',
      label: t('View'),
      icon: <Eye className='w-4 h-4' />,
      onClick: onView,
    })
  }

  if (showActive) {
    actions.push({
      key: 'active',
      label: t('Active'),
      icon: <img src={ApprovedIcon} alt='active' className='w-5 h-5' />,
      onClick: onActive,
    })
  }
  if (showBlock) {
    actions.push({
      key: 'block',
      label: t('Blocked'),
      icon: <img src={rejectedIcon} alt='delete' className='w-5 h-5' />,
      onClick: onBlocked,
    })
  }

  if (showApproved) {
    actions.push({
      key: 'approve',
      label: t('Approved'),
      icon: <img src={ApprovedIcon} alt='Approved' className='w-5 h-5' />,
      onClick: onApproved,
    })
  }
  if (showDelete) {
    actions.push({
      key: 'delete',
      label: t('Delete'),
      icon: <img src={deleteIcon} alt='Delete' className='w-5 h-5' />,
      onClick: onDelete,
    })
  }

  if (showEdit) {
    actions.push({
      key: 'edit',
      label: t('Edit'),
      icon: <img src={EditIcon} alt='Edit' className='w-5 h-5' />,
      onClick: onEdit,
    })
  }

  if (showReport) {
    actions.push({
      key: 'report',
      label: t('Report'),
      icon: <Flag className='w-4 h-4 text-yellow-500' />,
      onClick: onReport,
    })
  }
  if (showRejected) {
    actions.push({
      key: 'reject',
      label: t('Rejected'),
      icon: <img src={rejectedIcon} alt='reject' className='w-5 h-5' />,
      onClick: onRejected,
    })
  }
  if (showRepost) {
    actions.push({
      key: 'repost',
      label: t('Repost'),
      icon: <img src={repostIcon} alt='Repost' className='w-5 h-5' />,
      onClick: onRepost,
    })
  }

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        !triggerRef.current?.contains(e.target)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (open && triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      setPosition({
        top: rect.bottom + window.scrollY + 4,
        left: rect.right - 115 + window.scrollX,
      })
    }
  }, [open])

  if (actions.length === 0) return null

  return (
    <>
      {/* 3-dot button */}
      <button
        ref={triggerRef}
        onClick={() => setOpen((prev) => !prev)}
        className='w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100'
      >
        <MoreHorizontal className='w-5 h-5 text-gray-500 cursor-pointer' />
      </button>

      {/* Dropdown menu via portal */}
      {open &&
        createPortal(
          <div
            ref={dropdownRef}
            className={`absolute z-[9999]  w-40  rounded-md bg-white shadow-lg border border-gray-200`}
            style={{ top: `${position.top}px`, left: `${position.left}px` }}
          >
            <div className='py-1'>
              {actions.map(({ key, label, icon, onClick }) => (
                <button
                  key={key}
                  className='flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer'
                  onClick={() => {
                    setOpen(false)
                    onClick?.(rowData)
                  }}
                >
                  {icon}
                  {label}
                </button>
              ))}
            </div>
          </div>,
          document.body
        )}
    </>
  )
}

export default DropdownActions
