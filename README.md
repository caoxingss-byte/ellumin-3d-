# Ellumin 3D 查看器

在浏览器里查看 CAD 文件：
- 三维模型：STEP / STP、IGES / IGS、BREP、STL、OBJ —— 旋转、装配树、爆炸视图、剖切，测量点距、孔径、面距、孔距和零件尺寸
- 二维图纸：DWG、DXF —— 平移缩放、图层开关、文字和标注，测量两点距离和圆的直径

文件只在本机解析，不会上传。第一次打开后会缓存到本地，之后可以离线使用。iPhone / iPad：用 Safari 打开 → 分享 → 添加到主屏幕。

组件：three.js（MIT）；occt-import-js 和 Open CASCADE Technology（LGPL-2.1）；libredwg-web 和 GNU LibreDWG（GPL-3.0，用于 DWG/DXF）。许可证见 license.*.txt。
