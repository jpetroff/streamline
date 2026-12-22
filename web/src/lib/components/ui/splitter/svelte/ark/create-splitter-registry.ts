import * as splitter from '../../common/zag/splitter/index.ts'

export interface SplitterRegistryProps extends splitter.SplitterRegistryOptions {}

export interface SplitterRegistryReturn extends splitter.SplitterRegistry {}

export const createSplitterRegistry = (props?: splitter.SplitterRegistryOptions): splitter.SplitterRegistry => {
  return splitter.registry(props)
}
