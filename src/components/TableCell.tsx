import React from "react";
import "../styles/TableCell.scss";

interface CellProps {
  columnIndex: number;
  rowIndex: number;
  style: React.CSSProperties;
  frozen?: boolean;
  header?: boolean;
}

const TableCell: React.FC<CellProps> = ({
  columnIndex,
  rowIndex,
  style,
  frozen,
  header,
}) => {
  const content = header
    ? `Col ${columnIndex + 1}`
    : `R${rowIndex} C${columnIndex + 1}`;

  return (
    <div
      className={`table-cell ${header ? "header-cell" : ""} ${
        frozen ? "frozen-cell" : ""
      }`}
      style={style}
    >
      {content}
    </div>
  );
};

export default TableCell;

