/**
 * input: Local cover paths and native image props.
 * output: Ref-compatible cover images preserving the imported shelf dimensions.
 * pos: Home shelf port from vibe-profile / Cali; see CALI_LICENSE.md.
 * Once updated, update this header comment and the folder README.
 */

import { forwardRef, type ComponentPropsWithoutRef } from 'react'

type CaliImageProps = ComponentPropsWithoutRef<'img'> & {
  height: number
  src: string
  width: number
}

const CaliImage = forwardRef<HTMLImageElement, CaliImageProps>(
  ({ alt, ...props }, ref) => <img ref={ref} alt={alt} {...props} />,
)

CaliImage.displayName = 'CaliImage'

export default CaliImage
