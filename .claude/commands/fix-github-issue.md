请分析并修复Github的问题： $ARGUMENTS

按照这些步骤:
获取问题详情1.使用'gh issue view2.理解问题中描述的问题
搜索代码库中的相关文件3.
实施必要的更改来修复问题4.
编写并运行测试来验证修复
确保代码通过代码检查和类型检查6.
创建描述性的提交消息
推送并创建PR8.


记住对所有GitHub相关任务使用GitHubCLI(gh)



## 待处理问题（来自 issue #1）

### 3. 困难难度范围过大
**位置**: `src/types/index.ts:32`
- `hard` 的 `removeCount: [45, 55]` 与 `medium` 的 `[35, 45]` 在 45 处重叠
- 移除 55 个数字只剩 26 个提示数，低于标准数独最低要求

**建议调整**:
```tsx
hard: { name: '困难', removeCount: [48, 56] }  // 25-33 clues
```

### 4. 类型定义不一致
**位置**: `src/types/index.ts:9-17` 定义了 `GameState`，但 `src/hooks/useGame.ts:6-15` 使用不同的内部接口。

**要求**:
- 统一使用 `types/index.ts` 中的 `GameState` 类型
- 删除 `useGame.ts` 中未使用的内部类型定义

### 5. 生成算法第一行逻辑问题
**位置**: `src/logic/generator.ts:162`
```tsx
const firstRowKeep = Math.min(FIRST_ROW_MIN, 9 - Math.floor(targetRemove / 9));
```
`targetRemove / 9` 的逻辑不合理，第一行应该固定保留至少 `FIRST_ROW_MIN` 个数字。

**要求**: 修正第一行保留数字的计算逻辑，确保至少保留 `FIRST_ROW_MIN` 个数字。

---

分析下sudoku中存在的问题，创建一个issue，提交到github

