export type AssetItem = {
  id: string
  name: string
  type: "box" | "sphere" | "torus" | "cylinder"
}

export const assets: AssetItem[] = [
  {
    id: "1",
    name: "Test Model",
    type: "box",
  },
  {
    id: "2",
    name: "Sphere",
    type: "sphere",
  },
  {
    id: "3",
    name: "Torus",
    type: "torus",
  },
  {
    id: "4",
    name: "Cylinder",
    type: "cylinder",
  },
]
